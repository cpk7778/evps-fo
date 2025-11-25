<script setup></script>

<template>
    <div class="grid grid-cols-12 gap-8">
        <DsTopStats />

        <div class="col-span-12 xl:col-span-6">
            <DsMidLeft />
        </div>

        <div class="col-span-12 xl:col-span-6">
            <DsMidRight />
        </div>
    </div>

    <div class="grid grid-cols-1 gap-6 mt-8">
        <DsBottomList />
    </div>
</template>
