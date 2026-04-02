import { BeatLoader } from 'react-spinners';

export default function Loader({ loading = true, small = false, color = '#fff' }) {
	return (
		<div
			style={{
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center',
				width: small ? 'auto' : '100%',
				height: small ? 'auto' : '100vh',
			}}
		>
			<BeatLoader
				color={color}
				loading={loading}
				size={small ? 6 : 12}
				aria-label='Loading Spinner'
			/>
		</div>
	);
}
