import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

import { Bar } from 'react-chartjs-2';
import { Box, CircularProgress } from '@mui/material';
import axios from 'axios';
import * as React from 'react';

// 註冊 Chart.js 必要的組件
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

// 整理縣市累計人口
const formatMigrationByCounty = (apiData) => {
  return apiData.reduce((acc, data) => {
    const county = data.site_id.substring(0, 3);

    if (!acc[county]) {
      acc[county] = { maleTotal: 0, femaleTotal: 0 };
    }
    acc[county].maleTotal += Number(data.in_total_m);
    acc[county].femaleTotal += Number(data.in_total_f);

    return acc;
  }, {});
};

const ChartJSBarChart = () => {
  const [migration, setMigration] = React.useState(null);

  React.useEffect(() => {
    const getMigrationData = async () => {
      const apiPath = `https://www.ris.gov.tw/rs-opendata/api/v1/datastore/ODRP002/10601?page=1`;
      try {
        const response = await axios.get(apiPath);
        const aggregatedData = formatMigrationByCounty(
          response.data.responseData,
        );
        setMigration(aggregatedData);
      } catch (error) {
        console.log('getMigrationData錯誤:', error);
      }
    };
    getMigrationData();
  }, []);

  // 設定圖表資料
  if (!migration) return <CircularProgress />;

  // 取出縣市名稱
  const labels = Object.keys(migration);
  const chartData = {
    labels, // 圖表X軸
    datasets: [
      {
        label: '男性',
        data: labels.map((label) => migration[label].maleTotal),
        backgroundColor: 'rgba(25, 118, 210, 0.6)',
        borderColor: 'rgb(25, 118, 210)',
        borderWidth: 1,
      },
      {
        label: '女性',
        data: labels.map((label) => migration[label].femaleTotal),
        backgroundColor: 'rgba(220, 0, 78, 0.6)',
        borderColor: 'rgb(220, 0, 78)',
        borderWidth: 1,
      },
    ],
  };

  // 設定圖表選項
  const options = {
    responsive: true, // 響應式
    maintainAspectRatio: false, // 設定為false => 開啟圖表長寬自定義
    plugins: {
      title: {
        //圖表標題
        display: true,
        text: '106年1月各縣市遷入男女人口總計',
      },
      legend: {
        //圖表標示
        position: 'bottom',
      },
    },
    scales: {
      // 堆疊
      x: {
        stacked: true,
      },
      y: {
        stacked: false,
      },
    },
  };

  return (
    <Box sx={{ height: '520px' }}>
      <Bar data={chartData} options={options} />
    </Box>
  );
};

export default ChartJSBarChart;
