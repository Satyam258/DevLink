import { IconButton, Tooltip } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';

const ThemeToggle = () => {
  return (
    <Tooltip title="Dark mode depends on system theme">
      <IconButton disabled color="inherit">
        <Brightness4 />
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;
