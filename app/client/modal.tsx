import { createPortal } from 'react-dom';
import styles from './modal.module.css';

export function Modal({ children }: { children: React.ReactNode }) {
  return (
    createPortal(
      <>
        <div className={styles.modalBackground}></div>
        <div className={styles.modal}>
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
      <div style={{ backgroundColor: 'gray'}}>
        {message}
      </div>
      <div>
        <button onClick={close}>OK</button>
      </div>
    </Modal>
  );
}
