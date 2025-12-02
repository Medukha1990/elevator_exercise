import * as Form from '@radix-ui/react-form';
import type { JSX } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, Box } from 'theme-ui';

const SettingsForm = ({
	onSave,
}: {
	onSave: (s: any) => void;
}): JSX.Element => {
	const { t } = useTranslation();

	const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const form = event.currentTarget;

		const buildings = Number(
			(form.elements.namedItem('buildings') as HTMLInputElement).value,
		);
		const floors = Number(
			(form.elements.namedItem('floors') as HTMLInputElement).value,
		);
		const elevators = Number(
			(form.elements.namedItem('elevators') as HTMLInputElement).value,
		);

		onSave({ buildings, floors, elevators });
	};

	return (
		<Form.Root onSubmit={handleSubmit}>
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
					<Form.Field name='buildings'>
						<Form.Label>
							{t('settings.numberOfBuildings')}
						</Form.Label>
						<Form.Control asChild>
							<input type='number' defaultValue={1} min={1} />
						</Form.Control>
					</Form.Field>
				</Box>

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
						<Form.Label>
							{t('settings.numberOfElevators')}
						</Form.Label>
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
