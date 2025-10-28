import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#d90429', // fire-engine-red
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ef233c', // red-pantone
      contrastText: '#ffffff',
    },
    error: {
      main: '#ef233c',
    },
    background: {
      default: '#2b2d42',  
      paper: '#ffffff',
    },
    text: {
      primary: '#2b2d42', 
      secondary: '#8d99ae', 
    },
  },
  typography: {
    fontFamily: '"Google Sans", "Google Sans Code", sans-serif',
    h2: {
      fontFamily: '"Google Sans Code", serif',
      fontWeight: 700,
      color: '#ffffff',
      textAlign: 'center',
      letterSpacing: '-0.5px',
    },
    h5: {
      fontFamily: '"Nunito Sans", sans-serif',
      fontWeight: 700,
      color: '#2b2d42',
    },
    h6: {
      fontFamily: '"Google Sans Code", sans-serif',
      fontWeight: 600,
      color: '#ffffff',
    },
    body1: {
      fontFamily: '"Google Sans Code", sans-serif',
      color: '#2b2d42',
    },
    body2: {
      fontFamily: '"Google Sans Code", sans-serif',
      color: '#8d99ae',
    },
    button: {
      fontFamily: '"Google Sans Code", sans-serif',
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 600,
          padding: '10px 24px',
          transition: 'all 0.3s ease',
        },
        contained: {
          boxShadow: '0 2px 8px rgba(217, 4, 41, 0.2)',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(217, 4, 41, 0.3)',
          },
        },
        outlined: {
          borderWidth: '2px',
          background: '#d90429',
          borderColor: '#d90429',
          color: '#ffffff',
          '&:hover': {
            borderWidth: '2px',
            backgroundColor: '#d90429',
            borderColor: '#d90429',
            color: '#ffffff',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(43, 45, 66, 0.08)',
          border: '1px solid rgba(141, 153, 174, 0.1)',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 6px 20px rgba(43, 45, 66, 0.12)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(43, 45, 66, 0.08)',
        },
        elevation3: {
          boxShadow: '0 4px 16px rgba(43, 45, 66, 0.1)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#2b2d42',
          boxShadow: '0 2px 8px rgba(43, 45, 66, 0.15)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            backgroundColor: '#ffffff',
            fontFamily: '"Google Sans Code", sans-serif',
            '& fieldset': {
              borderColor: 'rgba(141, 153, 174, 0.3)',
              borderWidth: '2px',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(217, 4, 41, 0.5)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#d90429',
            },
          },
          '& .MuiInputLabel-root': {
            fontFamily: '"Google Sans Code", sans-serif',
          },
        },
      },
    },
    MuiAvatar: {
      styleOverrides: {
        root: {
          border: '3px solid #d90429',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: '"Google Sans Code", sans-serif',
          fontWeight: 500,
        },
        colorPrimary: {
          backgroundColor: '#d90429',
          color: '#ffffff',
        },
      },
    },
  },
});