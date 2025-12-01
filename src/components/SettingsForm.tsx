import * as Form from '@radix-ui/react-form';
import type { JSX } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Box } from 'theme-ui';

const SettingsForm = (): JSX.Element => {
	const { t } = useTranslation();

	return (
		<Form.Root onSubmit={(e) => e.preventDefault()}>
			<Box
				sx={{
					display: 'flex',
					flexDirection: 'column',
					gap: 3,
					alignItems: 'stretch',
					width: '100%',
				}}
			>
				<Box sx={{ width: '100%' }}>
					<Form.Field name='floors'>
						<Form.Label>{t('settings.numberOfFloors')}</Form.Label>
						<Form.Control asChild>
							<input type='number' defaultValue={5} min={1} />
						</Form.Control>
						<Form.Message match='valueMissing'>
							Required
						</Form.Message>
					</Form.Field>
				</Box>

				<Box sx={{ width: '100%' }}>
					<Form.Field name='elevators'>
						<Form.Label>Number of Elevators</Form.Label>
						<Form.Control asChild>
							<input type='number' defaultValue={2} min={1} />
						</Form.Control>
					</Form.Field>
				</Box>

				<Box
					sx={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						width: '100%',
						mt: 0,
					}}
				>
					<Form.Submit asChild>
						<Button type='submit'>Save</Button>
					</Form.Submit>
				</Box>
			</Box>
		</Form.Root>
	);
};

export default SettingsForm;
