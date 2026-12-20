import { TextField } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { customTheme } from '../../../theme/CustomTheme';

const CustomTextField = (props) => {
  return (
    <ThemeProvider theme={customTheme}>
      <TextField
        variant="standard"
        {...props}
      />
    </ThemeProvider>
  );
};

export default CustomTextField; 