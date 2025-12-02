import type { JSX } from 'react';
import { Box, Heading } from 'theme-ui';
import Header from './components/Header';
import Building from './components/Building';
import SettingsForm from './components/SettingsForm';
import { useTranslation } from 'react-i18next';
import useSettings from './hooks/useSettings';

export const App = (): JSX.Element => {
	const { t } = useTranslation();

	const { settings, updateSettings } = useSettings();

	const buildingsArray = Array.from({ length: settings.buildings });

	return (
		<Box
			sx={{
				p: [2, 3, 4],
				display: 'flex',
				flexDirection: 'column',
				gap: 5,
				width: '100%',
				maxWidth: 1200,
				mx: 'auto',
			}}
		>
			<Header />

			<SettingsForm onSave={updateSettings} />

			<Heading
				as='h2'
				sx={{ mt: 4, mb: 2, textAlign: ['center', 'left'] }}
			>
				{t('elevator_simulation')}
			</Heading>

			{buildingsArray.map((_, index) => (
				<Box key={index} sx={{ mt: 4 }}>
					<Heading as='h3' sx={{ mb: 3 }}>
						{t('building')} {index + 1}
					</Heading>

					<Building
						floors={settings.floors}
						elevatorsCount={settings.elevators}
					/>
				</Box>
			))}
		</Box>
	);
};

export default App;
