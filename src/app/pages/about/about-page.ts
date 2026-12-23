import { ChangeDetectionStrategy, Component, TemplateRef, computed, inject, viewChild } from '@angular/core';
import { Container, PageHeader } from '@mushilu-san/ui/layout';
import { DescriptionList, Timeline, TimelineItem, Card } from '@mushilu-san/ui/data-display';
import { CV } from '../../core/cv.data';
import { SeoService } from '../../core/seo.service';

@Component({
  selector: 'app-about-page',
  imports: [DescriptionList, Timeline, TimelineItem, Container, PageHeader, Card],
  templateUrl: './about-page.html',
  styleUrl: './about-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPage {
  protected readonly cv = CV;

  private readonly skillValue = viewChild.required<TemplateRef<never>>('skillValue');

  protected readonly skills = computed(() =>
    CV.skills.map((group) => ({ term: group.name, description: group.items.join(', '), content: this.skillValue() })),
  );

  protected skillItems(name: string): readonly string[] {
    return CV.skills.find((group) => group.name === name)?.items ?? [];
  }

  constructor() {
    inject(SeoService).set({ title: 'About', description: CV.summary, path: '/about' });
  }
}
