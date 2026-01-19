import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Paper from '@mui/material/Paper';
import { Box } from '@mui/material';
import ChartJSBarChart from './ChartComponent';
import { useDispatch, useSelector } from 'react-redux';
import { increase, reset, toggleDisable } from './redux/counterSlice';

export default function App() {
  // 按鈕計數
  const { count, isDisable } = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <>
      <Box
        sx={{
          m: 1,
        }}
      >
        <ButtonGroup
          variant="outlined"
          orientation="vertical"
          aria-label="Basic button group"
          sx={{
            '.MuiButtonGroup-grouped': {
              color: 'success.main',
            },
            '& .Mui-disabled': {
              backgroundColor: '#e0e0e0',
              color: '#9e9e9e',
            },
          }}
        >
          <Button onClick={() => dispatch(increase())} disabled={isDisable}>
            CLICK:{count}
          </Button>
          <Button onClick={() => dispatch(reset())}>CLEAR</Button>
          <Button onClick={() => dispatch(toggleDisable())}>
            {isDisable ? 'ABLE' : 'DISABLE'}
          </Button>
        </ButtonGroup>
      </Box>

      {/* 圖表 */}
      <Paper
        elevation={2}
        sx={{
          p: 3,
          m: 1,
          borderRadius: 2,
        }}
      >
        <ChartJSBarChart></ChartJSBarChart>
      </Paper>
    </>
  );
}
