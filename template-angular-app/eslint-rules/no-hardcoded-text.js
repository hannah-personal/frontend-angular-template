const {
  BindingPipe,
  KeyedRead,
  LiteralPrimitive,
  TemplateLiteralElement,
} = require('@angular-eslint/bundled-angular-compiler');
const { getTemplateParserServices } = require('@angular-eslint/utils');

const TEXT_ATTRIBUTES = new Set([
  'alt',
  'appTooltip',
  'aria-description',
  'aria-label',
  'aria-placeholder',
  'heading',
  'label',
  'placeholder',
  'title',
]);
const HAS_LETTERS = /\p{L}/u;

/** Collects string literals that would be rendered; keys given to the translate pipe, pipe arguments and property keys are not text. */
function findTextLiterals(ast, found = [], seen = new WeakSet()) {
  if (!ast || typeof ast !== 'object' || seen.has(ast)) return found;
  seen.add(ast);
  if (ast instanceof BindingPipe) {
    if (ast.name !== 'translate') findTextLiterals(ast.exp, found, seen);
    return found;
  }
  if (ast instanceof KeyedRead) return findTextLiterals(ast.receiver, found, seen);
  if (ast instanceof LiteralPrimitive) {
    if (typeof ast.value === 'string' && HAS_LETTERS.test(ast.value)) found.push(ast.value);
    return found;
  }
  if (ast instanceof TemplateLiteralElement) {
    if (HAS_LETTERS.test(ast.text)) found.push(ast.text);
    return found;
  }
  for (const [name, value] of Object.entries(ast)) {
    if (name === 'parent' || /span$/i.test(name)) continue;
    if (Array.isArray(value)) value.forEach((child) => findTextLiterals(child, found, seen));
    else findTextLiterals(value, found, seen);
  }
  return found;
}

module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Disallow hard-coded user-facing text in templates; use translation keys.',
    },
    schema: [],
    messages: {
      text: 'Hard-coded text "{{text}}". Move it to src/i18n/en.json and use the translate pipe.',
      attribute:
        'Hard-coded {{name}}="{{text}}". Move it to src/i18n/en.json and bind it with the translate pipe.',
    },
  },
  create(context) {
    const parserServices = getTemplateParserServices(context);

    const report = (node, messageId, data) =>
      context.report({
        loc: parserServices.convertNodeSourceSpanToLoc(node.sourceSpan),
        messageId,
        data,
      });

    return {
      Text(node) {
        const text = node.value.trim();
        if (HAS_LETTERS.test(text)) report(node, 'text', { text });
      },
      BoundText(node) {
        const text = (node.value.ast.strings ?? []).join(' ').trim();
        if (HAS_LETTERS.test(text)) report(node, 'text', { text });
        for (const literal of findTextLiterals(node.value.ast)) {
          report(node, 'text', { text: literal });
        }
      },
      'Element > TextAttribute'(node) {
        if (TEXT_ATTRIBUTES.has(node.name) && HAS_LETTERS.test(node.value)) {
          report(node, 'attribute', { name: node.name, text: node.value });
        }
      },
      'Element > BoundAttribute'(node) {
        if (!TEXT_ATTRIBUTES.has(node.name)) return;
        for (const literal of findTextLiterals(node.value)) {
          report(node, 'attribute', { name: node.name, text: literal });
        }
      },
    };
  },
};
