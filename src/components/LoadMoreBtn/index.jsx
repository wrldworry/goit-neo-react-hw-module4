import Loader from '../Loader';
import css from './LoadMoreBtn.module.css';

export default function LoadMoreBtn({ onLoadMore, isLoading, children }) {
	return (
		<div className={css.wrapper}>
			<button onClick={onLoadMore} className={css.button} disabled={isLoading}>
				{isLoading ? <Loader small /> : children}
			</button>
		</div>
	);
}
