import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { lesson } from '@/data/lesson';

/** One quiet line above the slide, so the slide's own title leads. */
export function LessonHeader() {
  return (
    <div className="flex items-center justify-between gap-4 text-base">
      <Breadcrumb>
        <BreadcrumbList className="flex-nowrap text-base">
          <BreadcrumbItem className="max-sm:hidden">
            <BreadcrumbLink href="https://bostonenglishcenter.com">
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="max-sm:hidden" />
          <BreadcrumbItem className="max-sm:hidden">
            <BreadcrumbLink href="https://bostonenglishcenter.com/free-english-materials">
              Free English Materials
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator className="max-sm:hidden" />
          <BreadcrumbItem>
            <h1>
              <BreadcrumbPage className="font-semibold">
                {lesson.title}
              </BreadcrumbPage>
            </h1>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <p className="shrink-0 text-muted-foreground">{lesson.level}</p>
    </div>
  );
}
