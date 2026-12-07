export class DialogRef<R = unknown> {
  readonly closed: Promise<R | undefined>;
  private settle!: (result: unknown) => void;

  constructor(
    readonly id: number,
    private readonly remove: () => void,
  ) {
    this.closed = new Promise<R | undefined>((resolve) => {
      this.settle = resolve as (result: unknown) => void;
    });
  }

  close(result?: R): void {
    this.remove();
    this.settle(result);
  }
}
