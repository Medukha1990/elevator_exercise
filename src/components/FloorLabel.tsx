import { Text } from 'theme-ui';
import { useTranslation } from 'react-i18next';
import type { JSX } from 'react';

export const FloorLabel = ({ floor }: { floor: number }): JSX.Element => {
	const { t } = useTranslation();

	return <Text sx={{ fontSize: 2 }}>{t('floor', { number: floor })}</Text>;
};

export default FloorLabel;
