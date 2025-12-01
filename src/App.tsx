import type { JSX } from 'react';
import { Box, Heading } from 'theme-ui';
import Header from './components/Header';
import CallElevatorButton from './components/CallElevatorButton';
import { FloorLabel } from './components/FloorLabel';
import { useTranslation } from 'react-i18next';

export const App = (): JSX.Element => {
	const { t } = useTranslation();

	return (
		<Box
			sx={{
				p: [2, 3, 4],
				display: 'flex',
				flexDirection: 'column',
				gap: 4,
				width: '100%',
				maxWidth: 1200,
				mx: 'auto',
			}}
		>
			<Header />

			<Box>
				<Heading as='h2' sx={{ mt: 0, textAlign: ['center', 'left'] }}>
					{t('demo_components')}
				</Heading>

				<Box
					sx={{
						display: ['flex', 'grid'],
						flexDirection: ['column', 'unset'],
						alignItems: 'center',
						justifyContent: ['center', 'flex-start'],
						gap: 3,
						gridTemplateColumns: ['1fr', 'repeat(4, auto)'],
						width: '100%',
						'& > *': {
							width: ['100%', 'auto'],
						},
					}}
				>
					<CallElevatorButton />
					<FloorLabel floor={1} />
					<FloorLabel floor={2} />
					<FloorLabel floor={3} />
				</Box>
			</Box>
		</Box>
	);
};

export default App;
