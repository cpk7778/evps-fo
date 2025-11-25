<script setup>
import { useLayout } from '@/layout/composables/layout';
import { onMounted, ref, watch } from 'vue';

const { getPrimary, getSurface, isDarkTheme } = useLayout();

const chartData = ref(null);
const chartOptions = ref(null);

function setChartData() {
    const documentStyle = getComputedStyle(document.documentElement);

    // 원래 데이터
    const lineRaw = [5000, 12000, 8000, 13000, 10000, 15000, 0, 0, 0, 0, 0, 0];
    const barRaw = [4000, 10000, 8500, 13000, 16000, 15000, null, null, null, null, null, null];

    // 누적 계산 함수
    const accumulate = (arr) => {
        const result = [];
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            if (arr[i] === null || arr[i] === undefined) {
                result.push(null);
            } else {
                sum += arr[i];
                result.push(sum);
            }
        }
        return result;
    };

    return {
        labels: ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'],
        datasets: [
            {
                type: 'line',
                label: 'Non-DT',
                backgroundColor: documentStyle.getPropertyValue('--p-primary-300'),
                data: accumulate(lineRaw),
                barThickness: 32
            },
            {
                type: 'bar',
                label: 'DT',
                backgroundColor: documentStyle.getPropertyValue('--p-primary-400'),
                data: accumulate(barRaw),
                barThickness: 32
            }
        ]
    };
}

function setChartOptions() {
    const documentStyle = getComputedStyle(document.documentElement);
    const borderColor = documentStyle.getPropertyValue('--surface-border');
    const textMutedColor = documentStyle.getPropertyValue('--text-color-secondary');

    return {
        maintainAspectRatio: false,
        aspectRatio: 0.8,
        scales: {
            x: {
                stacked: true,
                ticks: {
                    color: textMutedColor
                },
                grid: {
                    color: 'transparent',
                    borderColor: 'transparent'
                }
            },
            y: {
                stacked: true,
                ticks: {
                    color: textMutedColor
                },
                grid: {
                    color: borderColor,
                    borderColor: 'transparent',
                    drawTicks: false
                }
            }
        }
    };
}

watch([getPrimary, getSurface, isDarkTheme], () => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
});
</script>

<template>
    <div class="card">
        <div class="font-semibold text-xl mb-4">Revenue Stream</div>
        <Chart type="bar" :data="chartData" :options="chartOptions" class="h-80" />
    </div>
</template>
