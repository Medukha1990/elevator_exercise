import { useEffect, useState, type JSX } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Heading } from 'theme-ui';

const Header = (): JSX.Element => {
	const { t, i18n } = useTranslation();
	const [isDe, setIsDe] = useState(i18n.language === 'de');

	const changeLanguage = (lng: string) => {
		i18n.changeLanguage(lng);
		setIsDe(lng === 'de');
	};

	useEffect(() => {
		setIsDe(i18n.language === 'de');
	}, [i18n.language]);

	return (
		<Box
			sx={{
				display: 'flex',
				alignItems: 'center',
				flexDirection: ['column', 'row'],
				justifyContent: ['center', 'space-between'],
				padding: [2, 3],
				width: '100%',
			}}
		>
			<Heading
				sx={{
					fontSize: [3, 4],
					margin: 0,
					mb: [2, 0],
					textAlign: ['center', 'left'],
				}}
			>
				{t('app_title')}
			</Heading>

			<Box
				sx={{
					padding: [0, '20px'],
					display: 'flex',
					alignItems: 'center',
					justifyContent: ['center', 'flex-end'],
					width: ['100%', 'auto'],
				}}
			>
				<Box
					sx={{
						display: 'inline-flex',
						alignItems: 'center',
						gap: [1, 2],
						userSelect: 'none',
						fontSize: 1,
						color: 'text',
					}}
				>
					<Box
						as='button'
						onClick={() => changeLanguage('en')}
						aria-pressed={!isDe}
						sx={{
							background: 'transparent',
							border: 'none',
							padding: 0,
							margin: 0,
							cursor: 'pointer',
							color: !isDe ? 'primary' : 'text',
							fontWeight: !isDe ? 'bold' : 'normal',
						}}
					>
						en
					</Box>

					<Box as='span' sx={{ color: 'muted', mx: [1, 2] }}>
						/
					</Box>

					<Box
						as='button'
						onClick={() => changeLanguage('de')}
						aria-pressed={isDe}
						sx={{
							background: 'transparent',
							border: 'none',
							padding: 0,
							margin: 0,
							cursor: 'pointer',
							color: isDe ? 'primary' : 'text',
							fontWeight: isDe ? 'bold' : 'normal',
						}}
					>
						de
					</Box>
				</Box>
			</Box>
		</Box>
	);
};

export default Header;
