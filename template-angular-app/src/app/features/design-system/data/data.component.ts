import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { map } from 'rxjs';

import { ConfirmService } from '../../../core/confirm/confirm.service';
import { NotificationService } from '../../../core/notifications/notification.service';
import { BannerComponent } from '../../../shared/banner/banner.component';
import { IsoDate } from '../../../shared/calendar/iso-date';
import { TableComponent } from '../../../shared/table/table.component';
import { TableCellDirective } from '../../../shared/table/table-cell.directive';
import { TableActionEvent, TableChip, TableColumn } from '../../../shared/table/table-column';
import { DemoPanelsComponent } from '../demo-panels/demo-panels.component';

type MemberStatus = 'active' | 'invited' | 'suspended';

interface Member {
  id: number;
  name: string;
  email: string;
  city: string;
  status: MemberStatus;
  joined: IsoDate;
  commits: number;
  verified: boolean;
}

function member(
  id: number,
  name: string,
  city: string,
  status: MemberStatus,
  joined: IsoDate,
  commits: number,
  verified: boolean,
): Member {
  const email = `${name.toLowerCase().replace(/[^a-z]+/g, '.')}@example.com`;
  return { id, name, email, city, status, joined, commits, verified };
}

const MEMBERS: Member[] = [
  member(1, 'Ada Lovelace', 'London', 'active', '2024-03-12', 1240, true),
  member(2, 'Grace Hopper', 'New York', 'active', '2023-11-02', 3105, true),
  member(3, 'Alan Turing', 'Manchester', 'suspended', '2022-06-23', 870, true),
  member(4, 'Katherine Johnson', 'Hampton', 'active', '2025-01-15', 452, false),
  member(5, 'Hedy Lamarr', 'Vienna', 'invited', '2026-11-30', 0, false),
  member(6, 'Linus Torvalds', 'Portland', 'active', '2021-09-17', 9821, true),
  member(7, 'Margaret Hamilton', 'Boston', 'active', '2023-04-08', 2210, true),
  member(8, 'Tim Berners-Lee', 'Geneva', 'invited', '2026-12-01', 0, false),
  member(9, 'Barbara Liskov', 'Cambridge', 'active', '2022-02-27', 1530, true),
  member(10, 'Dennis Ritchie', 'Murray Hill', 'suspended', '2020-10-12', 4410, true),
  member(11, 'Radia Perlman', 'Seattle', 'active', '2024-08-19', 760, false),
  member(12, 'Konrad Zuse', 'Berlin', 'active', '2021-05-05', 2980, true),
];

const STATUS_CHIPS: Record<MemberStatus, TableChip> = {
  active: { labelKey: 'pages.designSystem.data.status.active', variant: 'success' },
  invited: { labelKey: 'pages.designSystem.data.status.invited', variant: 'info' },
  suspended: { labelKey: 'pages.designSystem.data.status.suspended', variant: 'warning' },
};

const LOAD_DELAY = 1000;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-design-system-data',
  imports: [
    BannerComponent,
    DemoPanelsComponent,
    TableCellDirective,
    TableComponent,
    TranslatePipe,
  ],
  styleUrl: 'data.component.scss',
  templateUrl: 'data.component.html',
})
export class DataComponent {
  private readonly confirm = inject(ConfirmService);
  private readonly notifications = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly members = signal<Member[]>([]);
  protected readonly loading = signal(true);
  private readonly memberId = toSignal(
    this.route.queryParamMap.pipe(map((params) => Number(params.get('member')))),
  );
  protected readonly openedMember = computed(() =>
    this.members().find((member) => member.id === this.memberId()),
  );

  protected readonly trackMember = (member: Member) => member.id;
  protected readonly memberName = (member: Member) => member.name;
  protected readonly memberLink = (member: Member) => `/design-system/data?member=${member.id}`;
  protected readonly columns: TableColumn<Member>[] = [
    { key: 'id', headerKey: 'pages.designSystem.data.columns.id', hidden: true },
    {
      key: 'name',
      type: 'avatar',
      headerKey: 'pages.designSystem.data.columns.name',
      sortable: true,
      width: '14rem',
    },
    { key: 'email', headerKey: 'pages.designSystem.data.columns.email' },
    {
      key: 'city',
      headerKey: 'pages.designSystem.data.columns.city',
      sortable: true,
      width: '8rem',
    },
    {
      key: 'status',
      type: 'chip',
      headerKey: 'pages.designSystem.data.columns.status',
      sortable: true,
      chip: (member) => STATUS_CHIPS[member.status],
    },
    {
      key: 'joined',
      type: 'date',
      headerKey: 'pages.designSystem.data.columns.joined',
      sortable: true,
    },
    {
      key: 'commits',
      type: 'number',
      headerKey: 'pages.designSystem.data.columns.commits',
      sortable: true,
    },
    {
      key: 'verified',
      type: 'icon',
      headerKey: 'pages.designSystem.data.columns.verified',
      align: 'center',
      sortable: true,
      icon: (member) =>
        member.verified
          ? {
              name: 'check',
              labelKey: 'pages.designSystem.data.verified',
              variant: 'success',
              filled: true,
            }
          : undefined,
    },
    {
      key: 'view',
      type: 'actions',
      headerKey: 'pages.designSystem.data.columns.view',
      align: 'center',
      actions: [{ id: 'view', labelKey: 'pages.designSystem.data.view', icon: 'eye' }],
    },
    {
      key: 'actions',
      type: 'menu',
      headerKey: 'pages.designSystem.data.columns.actions',
      align: 'end',
      actions: [
        {
          id: 'suspend',
          labelKey: 'pages.designSystem.data.suspend',
          icon: 'ban',
          hidden: (member) => member.status === 'suspended',
        },
        {
          id: 'reactivate',
          labelKey: 'pages.designSystem.data.reactivate',
          icon: 'rotate-ccw',
          hidden: (member) => member.status !== 'suspended',
        },
        { id: 'delete', labelKey: 'pages.designSystem.data.delete', icon: 'trash' },
      ],
    },
  ];

  constructor() {
    const timer = setTimeout(() => {
      this.members.set(MEMBERS);
      this.loading.set(false);
    }, LOAD_DELAY);
    inject(DestroyRef).onDestroy(() => clearTimeout(timer));
  }

  protected async onAction({ id, row }: TableActionEvent<Member>): Promise<void> {
    switch (id) {
      case 'view':
        await this.router.navigateByUrl(this.memberLink(row));
        return;
      case 'suspend':
      case 'reactivate':
        this.setStatus(row, id === 'suspend' ? 'suspended' : 'active');
        this.notifications.success('updated', 'item');
        return;
      case 'delete':
        if (!(await this.confirm.ask())) return;
        this.members.update((members) => members.filter((member) => member.id !== row.id));
        this.notifications.success('deleted', 'item');
    }
  }

  protected closeMember(): void {
    void this.router.navigate([], { relativeTo: this.route, queryParams: { member: null } });
  }

  private setStatus(row: Member, status: MemberStatus): void {
    this.members.update((members) =>
      members.map((member) => (member.id === row.id ? { ...member, status } : member)),
    );
  }
}
