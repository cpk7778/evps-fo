<script setup>
import { ProductService } from '@/service/ProductService';
import { onMounted, ref } from 'vue';

const products = ref(null);

function formatCurrency(value) {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'KRW' });
}

onMounted(() => {
    ProductService.getProducts().then((data) => (products.value = data));
});
</script>

<template>
    <div class="card">
        <div class="font-semibold text-xl mb-4">Recent Sales</div>
        <DataTable :value="products" :rows="5" :paginator="true" responsiveLayout="scroll">
            <Column field="id" header="ID" :sortable="true"></Column>
            <Column field="site" header="Site" :sortable="true"></Column>
            <Column field="name" header="과제" :sortable="true"></Column>
            <Column field="description" header="내용" :sortable="true"> </Column>
            <Column field="price" header="투자(백만원)" :sortable="true"> </Column>
            <Column field="quantity" header="절감(백만원)" :sortable="true"> </Column>
            <Column field="rating" header="ROI(년)" :sortable="true"> </Column>
            <Column field="category" header="부서" :sortable="true"> </Column>
            <Column field="inventoryStatus" header="담당자" :sortable="true"> </Column>
            <Column header="View">
                <template #body>
                    <Button icon="pi pi-search" type="button" class="p-button-text"></Button>
                </template>
            </Column>
        </DataTable>
    </div>
</template>
