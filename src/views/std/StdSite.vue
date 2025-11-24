<script setup>
import { computed, onMounted, ref } from 'vue';

const objDataList = ref([
    { name: 'A', age: 20 },
    { name: 'B', age: 25 },
    { name: 'C', age: 30 }
]);

const selectedObjDataList = ref(null);
const filteredData = ref([]); // 필수: 빈 배열로 초기화
const filters = ref({
    global: { value: '', matchMode: 'contains' }
});

const pageReport = computed(() => {
    return `총 ${filteredData.value.length}건`;
});

onMounted(() => {});
</script>

<template>
    <div class="card">
        <Paginator template="CurrentPageReport" currentPageReportTemplate="{first} to {last} of {totalRecords}" />
    </div>
</template>
