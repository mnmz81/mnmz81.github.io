import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { EntryCard } from '@mushilu-san/ui/data-display';
import { Chip, Meta } from '@mushilu-san/ui/primitives';
import type { PostMeta } from '../../core/content.models';

@Component({
  selector: 'app-post-card',
  imports: [RouterLink, DatePipe, EntryCard, Meta, Chip],
  templateUrl: './post-card.html',
  styleUrl: './post-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostCard {
  readonly post = input.required<PostMeta>();

  private readonly router = inject(Router);

  // mui-entry-card renders a plain <a href>: keep client-side routing, and leave modified clicks to the browser.
  protected open(event: MouseEvent): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    void this.router.navigate(['/blog', this.post().slug]);
  }
}
