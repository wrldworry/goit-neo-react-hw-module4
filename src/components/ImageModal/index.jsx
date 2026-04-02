import { FaTimes } from 'react-icons/fa';
import Loader from '../Loader';
import css from './ImageModal.module.css';
import Modal from 'react-modal';

Modal.setAppElement('#root');

export default function ImageModal({ selectedImage, modalIsOpen, closeModal }) {
	return (
		<Modal
			className={css.Modal}
			overlayClassName={css.Overlay}
			isOpen={modalIsOpen}
			onRequestClose={closeModal}
			contentLabel='Image preview'
		>
			<button className={css.CloseBtn} onClick={closeModal}>
				<FaTimes/>
			</button>
			<div className={css.ModalLoader}>
				<Loader />
			</div>
			<a href={selectedImage.links.html} target='_blank' rel='noreferrer'>
				<img
					className={css.ModalImage}
					src={selectedImage.urls.regular}
					alt={selectedImage.alt_description}
				/>
			</a>
			<p className={`${css.ImageInfo} ${css.InfoResolution}`}>
				{selectedImage.width}×{selectedImage.height}
			</p>
		</Modal>
	);
}
