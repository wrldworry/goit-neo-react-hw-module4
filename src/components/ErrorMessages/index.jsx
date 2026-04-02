import css from './ErrorMessages.module.css';

export default function ErrorMessages({ errorText = 'Something went wrong', info = false }) {
	return <div className={info ? css.error : css.info}>{errorText}</div>;
}
