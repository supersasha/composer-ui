import { createPortal } from 'react-dom';

export function Modal({ children }: { children: React.ReactNode }) {
  return (
    createPortal(
      <>
        <div className="fixed inset-0 bg-neutral-500/50"></div>
        <div className="
          fixed p-2 bg-[blanchedalmond]
          top-1/2 left-1/2 -translate-1/2
          border-4 border-solid border-neutral-500"
        >
          {children}
        </div>
      </>
    , document.body)
  );
}

export type MessageProps = {
  message: string;
  close: () => void;
}

export function Message(props: MessageProps) {
  const { message, close } = props;
  return (
    <Modal>
      <div>
        {message}
      </div>
      <div>
        <button className="block mt-4 mx-auto mb-0" onClick={close}>OK</button>
      </div>
    </Modal>
  );
}
