import Link from 'next/link';
import type { Project } from '@/lib/project';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

type Props = {
  projects: Project[];
};

function TagBadges({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

export function ProjectList({ projects }: Props) {
  if (projects.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Không có dự án nào phù hợp với thẻ đang chọn.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {projects.map((project) => (
        <Card key={project.slug}>
          <CardHeader>
            <CardTitle>{project.title}</CardTitle>
            <CardDescription>{project.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <TagBadges tags={project.tags} />
          </CardContent>
          <CardFooter className="gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href={`/projects/${project.slug}`}>Xem chi tiết</Link>
            </Button>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="secondary" size="sm">
                  Xem nhanh
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{project.title}</DialogTitle>
                  <DialogDescription>{project.description}</DialogDescription>
                </DialogHeader>
                <TagBadges tags={project.tags} />
                <DialogFooter showCloseButton>
                  <Button asChild size="sm">
                    <Link href={`/projects/${project.slug}`}>Mở trang dự án</Link>
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
