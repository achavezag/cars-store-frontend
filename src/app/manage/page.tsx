import { getAvailables } from "@/lib/api/inventory";
import ManageClient from "./manage-client";

export default async function ManagePage() {
  const availables = await getAvailables();

  return <ManageClient data={availables} />
}