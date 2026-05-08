import Edit from "@/components/editPage";
import { Note } from "@/lib/models/note";
import { connectDb } from "@/lib/db";

export default async function EditPage({ params }) {
  const { id } = await params;

  await connectDb();

  const note = await Note.findById(id).lean();

  if (!note) {
    return <div className="p-6">Note not found</div>;
  }

  const plainNote = {
    ...note,
    _id: note._id.toString(),
  };

  return (
    <div className="p-6">
      <Edit note={plainNote} />
    </div>
  );
}