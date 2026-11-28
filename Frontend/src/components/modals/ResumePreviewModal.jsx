import Modal from "../ui/Modal";

export default function ResumePreviewModal({ url, name, onClose }) {
  return (
    <Modal isOpen={!!url} onClose={onClose} title={`${name} - Resume`} maxWidth="max-w-4xl">
      {/* url ek blob: URL hai, server pe exist nahi karta */}
      <iframe src={url} title="Resume preview" className="h-[70vh] w-full rounded border" />
    </Modal>
  );
}