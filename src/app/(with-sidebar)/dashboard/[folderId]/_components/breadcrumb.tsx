import { Fragment } from "react";
import { getFileBreadcrumbAction } from "@/actions/breadcrumb";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export async function RenderBreadcrumb({ folderId }: { folderId: string | null }) {
  const breadcrumbData = await getFileBreadcrumbAction(folderId);

  return (
    <Breadcrumb className="pb-6">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/demo">Home</BreadcrumbLink>
        </BreadcrumbItem>

        {breadcrumbData.map(breadcrumb =>
          breadcrumb.id !== null ? (
            <Fragment key={breadcrumb.id}>
              <BreadcrumbSeparator />
              <BreadcrumbItem key={breadcrumb.id}>
                <BreadcrumbLink href={`/demo/${breadcrumb.id ?? ""}`}>{breadcrumb.name}</BreadcrumbLink>
              </BreadcrumbItem>
            </Fragment>
          ) : null
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
