export const ProductService = {
    getProductsData() {
        return [
            {
                id: '1000',
                site: 'OH2',
                name: 'Steam Boiler Excess O2 최적화',
                description: '보일러에 Excess O2 센서와 CO2 센서를 설치하여, 실시간으로 측정된 데이터를 기반으로 연소 공정(LNG 밸브 및 Air 댐퍼)을 자동 제어함으로써 연소 효율을 극대화',
                image: 'bamboo-watch.jpg',
                invest: 4.2,
                org: 'Infra운영팀',
                saving: 3.3,
                emp: '전진형 PM, 한규진PM, 유희선 PM',
                roi: 1.3
            },
            {
                id: '1001',
                site: 'OH2',
                name: 'Hot Oil Heater Excess O2 최적화',
                description: 'Hot Oil Heater에 O2 및 CO2 센서 설치를 통한 연소 효율 향상',
                image: 'black-watch.jpg',
                invest: 8.4,
                org: 'Infra운영팀',
                saving: 2.0,
                emp: '전진형 PM, 한규진PM, 유희선 PM',
                roi: 4.2
            },
            {
                id: '1002',
                site: 'OH2',
                name: ' 전극 Coater Dryer Hot Oil 공급 온도 조정',
                description: 'Hot Oil 공급 온도 하향 조정을 통해 히터 효율 개선. 양산 Site 라인 별 공급 온도 검토.',
                image: 'blue-band.jpg',
                invest: 0,
                org: 'Infra운영팀',
                saving: 21.5,
                emp: '김양현PM, 유희선PM, 전진형PM, 정유림PM',
                roi: 0
            },
            {
                id: '1003',
                site: 'OH2',
                name: '전극 Clean Room 환기횟수 축소',
                description: '전극 Clean Class 실측 Particle Data 기반, BFU OFF',
                image: 'blue-t-shirt.jpg',
                invest: 0,
                org: '전극공정기술팀, Infra기술/운영팀',
                saving: 4.0,
                emp: '김양현PM, 유희선PM, 오상민PM, 이정원PM',
                roi: 0
            },
            {
                id: '1004',
                site: 'OH2',
                name: 'Cooling Water 자동스케일제거장치 도입',
                description: '스케일 제거 장치 도입을 통한 냉각수 시스템 무약품 운영 및 수질 개선을 통한 유지/보수 비용 및 동력비 절감',
                image: 'bracelet.jpg',
                invest: 3.8,
                org: 'Infra기술팀',
                saving: 2.5,
                emp: '조상원PM, 이정은PM',
                roi: 1.5
            },
            {
                id: '1005',
                site: 'OH2',
                name: 'Brown Purse',
                description: 'Product Description',
                image: 'brown-purse.jpg',
                invest: 120,
                org: 'Infra운영팀',
                saving: 0,
                emp: 'OUTOFSTOCK',
                roi: 4
            },
            {
                id: '1006',
                site: 'OH2',
                name: 'Chakra Bracelet',
                description: 'Product Description',
                image: 'chakra-bracelet.jpg',
                invest: 32,
                org: 'Infra운영팀',
                saving: 5,
                emp: 'LOWSTOCK',
                roi: 3
            },
            {
                id: '1007',
                site: 'OH2',
                name: 'Galaxy Earrings',
                description: 'Product Description',
                image: 'galaxy-earrings.jpg',
                invest: 34,
                org: 'Infra운영팀',
                saving: 23,
                emp: 'INSTOCK',
                roi: 5
            },
            {
                id: '1008',
                site: 'OH2',
                name: 'Game Controller',
                description: 'Product Description',
                image: 'game-controller.jpg',
                invest: 99,
                org: 'Infra운영팀',
                saving: 2,
                emp: 'LOWSTOCK',
                roi: 4
            },
            {
                id: '1009',
                site: 'OH2',
                name: 'Gaming Set',
                description: 'Product Description',
                image: 'gaming-set.jpg',
                invest: 299,
                org: 'Infra운영팀',
                saving: 63,
                emp: 'INSTOCK',
                roi: 3
            },
            {
                id: '1010',
                site: 'OH2',
                name: 'Gold Phone Case',
                description: 'Product Description',
                image: 'gold-phone-case.jpg',
                invest: 24,
                org: 'Infra운영팀',
                saving: 0,
                emp: 'OUTOFSTOCK',
                roi: 4
            },
            {
                id: '1011',
                site: 'OH2',
                name: 'Green Earbuds',
                description: 'Product Description',
                image: 'green-earbuds.jpg',
                invest: 89,
                org: 'Electronics',
                saving: 23,
                emp: 'INSTOCK',
                roi: 4
            },
            {
                id: '1012',
                site: 'OH2',
                name: 'Green T-Shirt',
                description: 'Product Description',
                image: 'green-t-shirt.jpg',
                invest: 49,
                org: 'Clothing',
                saving: 74,
                emp: 'INSTOCK',
                roi: 5
            },
            {
                id: '1013',
                site: 'OH2',
                name: 'Grey T-Shirt',
                description: 'Product Description',
                image: 'grey-t-shirt.jpg',
                invest: 48,
                org: 'Clothing',
                saving: 0,
                emp: 'OUTOFSTOCK',
                roi: 3
            },
            {
                id: '1014',
                site: 'OH2',
                name: 'Headphones',
                description: 'Product Description',
                image: 'headphones.jpg',
                invest: 175,
                org: 'Electronics',
                saving: 8,
                emp: 'LOWSTOCK',
                roi: 5
            },
            {
                id: '1015',
                site: 'OH2',
                name: 'Light Green T-Shirt',
                description: 'Product Description',
                image: 'light-green-t-shirt.jpg',
                invest: 49,
                org: 'Clothing',
                saving: 34,
                emp: 'INSTOCK',
                roi: 4
            },
            {
                id: '1016',
                site: 'OH2',
                name: 'Lime Band',
                description: 'Product Description',
                image: 'lime-band.jpg',
                invest: 79,
                org: 'Fitness',
                saving: 12,
                emp: 'INSTOCK',
                roi: 3
            },
            {
                id: '1017',
                site: 'OH2',
                name: 'Mini Speakers',
                description: 'Product Description',
                image: 'mini-speakers.jpg',
                invest: 85,
                org: 'Clothing',
                saving: 42,
                emp: 'INSTOCK',
                roi: 4
            },
            {
                id: '1018',
                site: 'OH2',
                name: 'Painted Phone Case',
                description: 'Product Description',
                image: 'painted-phone-case.jpg',
                invest: 56,
                org: 'Accessories',
                saving: 41,
                emp: 'INSTOCK',
                roi: 5
            },
            {
                id: '1019',
                site: 'OH2',
                name: 'Pink Band',
                description: 'Product Description',
                image: 'pink-band.jpg',
                invest: 79,
                org: 'Fitness',
                saving: 63,
                emp: 'INSTOCK',
                roi: 4
            },
            {
                id: '1020',
                site: 'OH2',
                name: 'Pink Purse',
                description: 'Product Description',
                image: 'pink-purse.jpg',
                invest: 110,
                org: 'Accessories',
                saving: 0,
                emp: 'OUTOFSTOCK',
                roi: 4
            },
            {
                id: '1021',
                site: 'OH2',
                name: 'Purple Band',
                description: 'Product Description',
                image: 'purple-band.jpg',
                invest: 79,
                org: 'Fitness',
                saving: 6,
                emp: 'LOWSTOCK',
                roi: 3
            },
            {
                id: '1022',
                site: 'OH2',
                name: 'Purple Gemstone Necklace',
                description: 'Product Description',
                image: 'purple-gemstone-necklace.jpg',
                invest: 45,
                org: 'Accessories',
                saving: 62,
                emp: 'INSTOCK',
                roi: 4
            },
            {
                id: '1023',
                site: 'OH2',
                name: 'Purple T-Shirt',
                description: 'Product Description',
                image: 'purple-t-shirt.jpg',
                invest: 49,
                org: 'Clothing',
                saving: 2,
                emp: 'LOWSTOCK',
                roi: 5
            },
            {
                id: '1024',
                site: 'OH2',
                name: 'Shoes',
                description: 'Product Description',
                image: 'shoes.jpg',
                invest: 64,
                org: 'Clothing',
                saving: 0,
                emp: 'INSTOCK',
                roi: 4
            },
            {
                id: '1025',
                site: 'OH2',
                name: 'Sneakers',
                description: 'Product Description',
                image: 'sneakers.jpg',
                invest: 78,
                org: 'Clothing',
                saving: 52,
                emp: 'INSTOCK',
                roi: 4
            },
            {
                id: '1026',
                site: 'OH2',
                name: 'Teal T-Shirt',
                description: 'Product Description',
                image: 'teal-t-shirt.jpg',
                invest: 49,
                org: 'Clothing',
                saving: 3,
                emp: 'LOWSTOCK',
                roi: 3
            },
            {
                id: '1027',
                site: 'OH2',
                name: 'Yellow Earbuds',
                description: 'Product Description',
                image: 'yellow-earbuds.jpg',
                invest: 89,
                org: 'Electronics',
                saving: 35,
                emp: 'INSTOCK',
                roi: 3
            },
            {
                id: '1028',
                site: 'OH2',
                name: 'Yoga Mat',
                description: 'Product Description',
                image: 'yoga-mat.jpg',
                invest: 20,
                org: 'Fitness',
                saving: 15,
                emp: 'INSTOCK',
                roi: 5
            },
            {
                id: '1029',
                site: 'OH2',
                name: 'Yoga Set',
                description: 'Product Description',
                image: 'yoga-set.jpg',
                invest: 20,
                org: 'Fitness',
                saving: 25,
                emp: 'INSTOCK',
                roi: 8
            }
        ];
    },

    getProductsWithOrdersData() {
        return [
            {
                id: '1000',
                site: 'f230fh0g3',
                name: 'Bamboo Watch',
                description: 'Product Description',
                image: 'bamboo-watch.jpg',
                invest: 65,
                org: 'Accessories',
                saving: 24,
                emp: 'INSTOCK',
                roi: 5,
                orders: [
                    {
                        id: '1000-0',
                        productsite: 'f230fh0g3',
                        date: '2020-09-13',
                        amount: 65,
                        saving: 1,
                        customer: 'David James',
                        status: 'PENDING'
                    },
                    {
                        id: '1000-1',
                        productsite: 'f230fh0g3',
                        date: '2020-05-14',
                        amount: 130,
                        saving: 2,
                        customer: 'Leon Rodrigues',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1000-2',
                        productsite: 'f230fh0g3',
                        date: '2019-01-04',
                        amount: 65,
                        saving: 1,
                        customer: 'Juan Alejandro',
                        status: 'RETURNED'
                    },
                    {
                        id: '1000-3',
                        productsite: 'f230fh0g3',
                        date: '2020-09-13',
                        amount: 195,
                        saving: 3,
                        customer: 'Claire Morrow',
                        status: 'CANCELLED'
                    }
                ]
            },
            {
                id: '1001',
                site: 'nvklal433',
                name: 'Black Watch',
                description: 'Product Description',
                image: 'black-watch.jpg',
                invest: 72,
                org: 'Accessories',
                saving: 61,
                emp: 'INSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1001-0',
                        productsite: 'nvklal433',
                        date: '2020-05-14',
                        amount: 72,
                        saving: 1,
                        customer: 'Maisha Jefferson',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1001-1',
                        productsite: 'nvklal433',
                        date: '2020-02-28',
                        amount: 144,
                        saving: 2,
                        customer: 'Octavia Murillo',
                        status: 'PENDING'
                    }
                ]
            },
            {
                id: '1002',
                site: 'zz21cz3c1',
                name: 'Blue Band',
                description: 'Product Description',
                image: 'blue-band.jpg',
                invest: 79,
                org: 'Fitness',
                saving: 2,
                emp: 'LOWSTOCK',
                roi: 3,
                orders: [
                    {
                        id: '1002-0',
                        productsite: 'zz21cz3c1',
                        date: '2020-07-05',
                        amount: 79,
                        saving: 1,
                        customer: 'Stacey Leja',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1002-1',
                        productsite: 'zz21cz3c1',
                        date: '2020-02-06',
                        amount: 79,
                        saving: 1,
                        customer: 'Ashley Wickens',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1003',
                site: '244wgerg2',
                name: 'Blue T-Shirt',
                description: 'Product Description',
                image: 'blue-t-shirt.jpg',
                invest: 29,
                org: 'Clothing',
                saving: 25,
                emp: 'INSTOCK',
                roi: 5,
                orders: []
            },
            {
                id: '1004',
                site: 'h456wer53',
                name: 'Bracelet',
                description: 'Product Description',
                image: 'bracelet.jpg',
                invest: 15,
                org: 'Accessories',
                saving: 73,
                emp: 'INSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1004-0',
                        productsite: 'h456wer53',
                        date: '2020-09-05',
                        amount: 60,
                        saving: 4,
                        customer: 'Mayumi Misaki',
                        status: 'PENDING'
                    },
                    {
                        id: '1004-1',
                        productsite: 'h456wer53',
                        date: '2019-04-16',
                        amount: 2,
                        saving: 30,
                        customer: 'Francesco Salvatore',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1005',
                site: 'av2231fwg',
                name: 'Brown Purse',
                description: 'Product Description',
                image: 'brown-purse.jpg',
                invest: 120,
                org: 'Accessories',
                saving: 0,
                emp: 'OUTOFSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1005-0',
                        productsite: 'av2231fwg',
                        date: '2020-01-25',
                        amount: 120,
                        saving: 1,
                        customer: 'Isabel Sinclair',
                        status: 'RETURNED'
                    },
                    {
                        id: '1005-1',
                        productsite: 'av2231fwg',
                        date: '2019-03-12',
                        amount: 240,
                        saving: 2,
                        customer: 'Lionel Clifford',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1005-2',
                        productsite: 'av2231fwg',
                        date: '2019-05-05',
                        amount: 120,
                        saving: 1,
                        customer: 'Cody Chavez',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1006',
                site: 'bib36pfvm',
                name: 'Chakra Bracelet',
                description: 'Product Description',
                image: 'chakra-bracelet.jpg',
                invest: 32,
                org: 'Accessories',
                saving: 5,
                emp: 'LOWSTOCK',
                roi: 3,
                orders: [
                    {
                        id: '1006-0',
                        productsite: 'bib36pfvm',
                        date: '2020-02-24',
                        amount: 32,
                        saving: 1,
                        customer: 'Arvin Darci',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1006-1',
                        productsite: 'bib36pfvm',
                        date: '2020-01-14',
                        amount: 64,
                        saving: 2,
                        customer: 'Izzy Jones',
                        status: 'PENDING'
                    }
                ]
            },
            {
                id: '1007',
                site: 'mbvjkgip5',
                name: 'Galaxy Earrings',
                description: 'Product Description',
                image: 'galaxy-earrings.jpg',
                invest: 34,
                org: 'Accessories',
                saving: 23,
                emp: 'INSTOCK',
                roi: 5,
                orders: [
                    {
                        id: '1007-0',
                        productsite: 'mbvjkgip5',
                        date: '2020-06-19',
                        amount: 34,
                        saving: 1,
                        customer: 'Jennifer Smith',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1008',
                site: 'vbb124btr',
                name: 'Game Controller',
                description: 'Product Description',
                image: 'game-controller.jpg',
                invest: 99,
                org: 'Electronics',
                saving: 2,
                emp: 'LOWSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1008-0',
                        productsite: 'vbb124btr',
                        date: '2020-01-05',
                        amount: 99,
                        saving: 1,
                        customer: 'Jeanfrancois David',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1008-1',
                        productsite: 'vbb124btr',
                        date: '2020-01-19',
                        amount: 198,
                        saving: 2,
                        customer: 'Ivar Greenwood',
                        status: 'RETURNED'
                    }
                ]
            },
            {
                id: '1009',
                site: 'cm230f032',
                name: 'Gaming Set',
                description: 'Product Description',
                image: 'gaming-set.jpg',
                invest: 299,
                org: 'Electronics',
                saving: 63,
                emp: 'INSTOCK',
                roi: 3,
                orders: [
                    {
                        id: '1009-0',
                        productsite: 'cm230f032',
                        date: '2020-06-24',
                        amount: 299,
                        saving: 1,
                        customer: 'Kadeem Mujtaba',
                        status: 'PENDING'
                    },
                    {
                        id: '1009-1',
                        productsite: 'cm230f032',
                        date: '2020-05-11',
                        amount: 299,
                        saving: 1,
                        customer: 'Ashley Wickens',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1009-2',
                        productsite: 'cm230f032',
                        date: '2019-02-07',
                        amount: 299,
                        saving: 1,
                        customer: 'Julie Johnson',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1009-3',
                        productsite: 'cm230f032',
                        date: '2020-04-26',
                        amount: 299,
                        saving: 1,
                        customer: 'Tony Costa',
                        status: 'CANCELLED'
                    }
                ]
            },
            {
                id: '1010',
                site: 'plb34234v',
                name: 'Gold Phone Case',
                description: 'Product Description',
                image: 'gold-phone-case.jpg',
                invest: 24,
                org: 'Accessories',
                saving: 0,
                emp: 'OUTOFSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1010-0',
                        productsite: 'plb34234v',
                        date: '2020-02-04',
                        amount: 24,
                        saving: 1,
                        customer: 'James Butt',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1010-1',
                        productsite: 'plb34234v',
                        date: '2020-05-05',
                        amount: 48,
                        saving: 2,
                        customer: 'Josephine Darakjy',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1011',
                site: '4920nnc2d',
                name: 'Green Earbuds',
                description: 'Product Description',
                image: 'green-earbuds.jpg',
                invest: 89,
                org: 'Electronics',
                saving: 23,
                emp: 'INSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1011-0',
                        productsite: '4920nnc2d',
                        date: '2020-06-01',
                        amount: 89,
                        saving: 1,
                        customer: 'Art Venere',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1012',
                site: '250vm23cc',
                name: 'Green T-Shirt',
                description: 'Product Description',
                image: 'green-t-shirt.jpg',
                invest: 49,
                org: 'Clothing',
                saving: 74,
                emp: 'INSTOCK',
                roi: 5,
                orders: [
                    {
                        id: '1012-0',
                        productsite: '250vm23cc',
                        date: '2020-02-05',
                        amount: 49,
                        saving: 1,
                        customer: 'Lenna Paprocki',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1012-1',
                        productsite: '250vm23cc',
                        date: '2020-02-15',
                        amount: 49,
                        saving: 1,
                        customer: 'Donette Foller',
                        status: 'PENDING'
                    }
                ]
            },
            {
                id: '1013',
                site: 'fldsmn31b',
                name: 'Grey T-Shirt',
                description: 'Product Description',
                image: 'grey-t-shirt.jpg',
                invest: 48,
                org: 'Clothing',
                saving: 0,
                emp: 'OUTOFSTOCK',
                roi: 3,
                orders: [
                    {
                        id: '1013-0',
                        productsite: 'fldsmn31b',
                        date: '2020-04-01',
                        amount: 48,
                        saving: 1,
                        customer: 'Simona Morasca',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1014',
                site: 'waas1x2as',
                name: 'Headphones',
                description: 'Product Description',
                image: 'headphones.jpg',
                invest: 175,
                org: 'Electronics',
                saving: 8,
                emp: 'LOWSTOCK',
                roi: 5,
                orders: [
                    {
                        id: '1014-0',
                        productsite: 'waas1x2as',
                        date: '2020-05-15',
                        amount: 175,
                        saving: 1,
                        customer: 'Lenna Paprocki',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1014-1',
                        productsite: 'waas1x2as',
                        date: '2020-01-02',
                        amount: 175,
                        saving: 1,
                        customer: 'Donette Foller',
                        status: 'CANCELLED'
                    }
                ]
            },
            {
                id: '1015',
                site: 'vb34btbg5',
                name: 'Light Green T-Shirt',
                description: 'Product Description',
                image: 'light-green-t-shirt.jpg',
                invest: 49,
                org: 'Clothing',
                saving: 34,
                emp: 'INSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1015-0',
                        productsite: 'vb34btbg5',
                        date: '2020-07-02',
                        amount: 98,
                        saving: 2,
                        customer: 'Mitsue Tollner',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1016',
                site: 'k8l6j58jl',
                name: 'Lime Band',
                description: 'Product Description',
                image: 'lime-band.jpg',
                invest: 79,
                org: 'Fitness',
                saving: 12,
                emp: 'INSTOCK',
                roi: 3,
                orders: []
            },
            {
                id: '1017',
                site: 'v435nn85n',
                name: 'Mini Speakers',
                description: 'Product Description',
                image: 'mini-speakers.jpg',
                invest: 85,
                org: 'Clothing',
                saving: 42,
                emp: 'INSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1017-0',
                        productsite: 'v435nn85n',
                        date: '2020-07-12',
                        amount: 85,
                        saving: 1,
                        customer: 'Minna Amigon',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1018',
                site: '09zx9c0zc',
                name: 'Painted Phone Case',
                description: 'Product Description',
                image: 'painted-phone-case.jpg',
                invest: 56,
                org: 'Accessories',
                saving: 41,
                emp: 'INSTOCK',
                roi: 5,
                orders: [
                    {
                        id: '1018-0',
                        productsite: '09zx9c0zc',
                        date: '2020-07-01',
                        amount: 56,
                        saving: 1,
                        customer: 'Abel Maclead',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1018-1',
                        productsite: '09zx9c0zc',
                        date: '2020-05-02',
                        amount: 56,
                        saving: 1,
                        customer: 'Minna Amigon',
                        status: 'RETURNED'
                    }
                ]
            },
            {
                id: '1019',
                site: 'mnb5mb2m5',
                name: 'Pink Band',
                description: 'Product Description',
                image: 'pink-band.jpg',
                invest: 79,
                org: 'Fitness',
                saving: 63,
                emp: 'INSTOCK',
                roi: 4,
                orders: []
            },
            {
                id: '1020',
                site: 'r23fwf2w3',
                name: 'Pink Purse',
                description: 'Product Description',
                image: 'pink-purse.jpg',
                invest: 110,
                org: 'Accessories',
                saving: 0,
                emp: 'OUTOFSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1020-0',
                        productsite: 'r23fwf2w3',
                        date: '2020-05-29',
                        amount: 110,
                        saving: 1,
                        customer: 'Kiley Caldarera',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1020-1',
                        productsite: 'r23fwf2w3',
                        date: '2020-02-11',
                        amount: 220,
                        saving: 2,
                        customer: 'Graciela Ruta',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1021',
                site: 'pxpzczo23',
                name: 'Purple Band',
                description: 'Product Description',
                image: 'purple-band.jpg',
                invest: 79,
                org: 'Fitness',
                saving: 6,
                emp: 'LOWSTOCK',
                roi: 3,
                orders: [
                    {
                        id: '1021-0',
                        productsite: 'pxpzczo23',
                        date: '2020-02-02',
                        amount: 79,
                        saving: 1,
                        customer: 'Cammy Albares',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1022',
                site: '2c42cb5cb',
                name: 'Purple Gemstone Necklace',
                description: 'Product Description',
                image: 'purple-gemstone-necklace.jpg',
                invest: 45,
                org: 'Accessories',
                saving: 62,
                emp: 'INSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1022-0',
                        productsite: '2c42cb5cb',
                        date: '2020-06-29',
                        amount: 45,
                        saving: 1,
                        customer: 'Mattie Poquette',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1022-1',
                        productsite: '2c42cb5cb',
                        date: '2020-02-11',
                        amount: 135,
                        saving: 3,
                        customer: 'Meaghan Garufi',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1023',
                site: '5k43kkk23',
                name: 'Purple T-Shirt',
                description: 'Product Description',
                image: 'purple-t-shirt.jpg',
                invest: 49,
                org: 'Clothing',
                saving: 2,
                emp: 'LOWSTOCK',
                roi: 5,
                orders: [
                    {
                        id: '1023-0',
                        productsite: '5k43kkk23',
                        date: '2020-04-15',
                        amount: 49,
                        saving: 1,
                        customer: 'Gladys Rim',
                        status: 'RETURNED'
                    }
                ]
            },
            {
                id: '1024',
                site: 'lm2tny2k4',
                name: 'Shoes',
                description: 'Product Description',
                image: 'shoes.jpg',
                invest: 64,
                org: 'Clothing',
                saving: 0,
                emp: 'INSTOCK',
                roi: 4,
                orders: []
            },
            {
                id: '1025',
                site: 'nbm5mv45n',
                name: 'Sneakers',
                description: 'Product Description',
                image: 'sneakers.jpg',
                invest: 78,
                org: 'Clothing',
                saving: 52,
                emp: 'INSTOCK',
                roi: 4,
                orders: [
                    {
                        id: '1025-0',
                        productsite: 'nbm5mv45n',
                        date: '2020-02-19',
                        amount: 78,
                        saving: 1,
                        customer: 'Yuki Whobrey',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1025-1',
                        productsite: 'nbm5mv45n',
                        date: '2020-05-21',
                        amount: 78,
                        saving: 1,
                        customer: 'Fletcher Flosi',
                        status: 'PENDING'
                    }
                ]
            },
            {
                id: '1026',
                site: 'zx23zc42c',
                name: 'Teal T-Shirt',
                description: 'Product Description',
                image: 'teal-t-shirt.jpg',
                invest: 49,
                org: 'Clothing',
                saving: 3,
                emp: 'LOWSTOCK',
                roi: 3,
                orders: [
                    {
                        id: '1026-0',
                        productsite: 'zx23zc42c',
                        date: '2020-04-24',
                        amount: 98,
                        saving: 2,
                        customer: 'Bette Nicka',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1027',
                site: 'acvx872gc',
                name: 'Yellow Earbuds',
                description: 'Product Description',
                image: 'yellow-earbuds.jpg',
                invest: 89,
                org: 'Electronics',
                saving: 35,
                emp: 'INSTOCK',
                roi: 3,
                orders: [
                    {
                        id: '1027-0',
                        productsite: 'acvx872gc',
                        date: '2020-01-29',
                        amount: 89,
                        saving: 1,
                        customer: 'Veronika Inouye',
                        status: 'DELIVERED'
                    },
                    {
                        id: '1027-1',
                        productsite: 'acvx872gc',
                        date: '2020-06-11',
                        amount: 89,
                        saving: 1,
                        customer: 'Willard Kolmetz',
                        status: 'DELIVERED'
                    }
                ]
            },
            {
                id: '1028',
                site: 'tx125ck42',
                name: 'Yoga Mat',
                description: 'Product Description',
                image: 'yoga-mat.jpg',
                invest: 20,
                org: 'Fitness',
                saving: 15,
                emp: 'INSTOCK',
                roi: 5,
                orders: []
            },
            {
                id: '1029',
                site: 'gwuby345v',
                name: 'Yoga Set',
                description: 'Product Description',
                image: 'yoga-set.jpg',
                invest: 20,
                org: 'Fitness',
                saving: 25,
                emp: 'INSTOCK',
                roi: 8,
                orders: [
                    {
                        id: '1029-0',
                        productsite: 'gwuby345v',
                        date: '2020-02-14',
                        amount: 4,
                        saving: 80,
                        customer: 'Maryann Royster',
                        status: 'DELIVERED'
                    }
                ]
            }
        ];
    },

    getProductsMini() {
        return Promise.resolve(this.getProductsData().slice(0, 5));
    },

    getProductsSmall() {
        return Promise.resolve(this.getProductsData().slice(0, 10));
    },

    getProducts() {
        return Promise.resolve(this.getProductsData());
    },

    getProductsWithOrdersSmall() {
        return Promise.resolve(this.getProductsWithOrdersData().slice(0, 10));
    },

    getProductsWithOrders() {
        return Promise.resolve(this.getProductsWithOrdersData());
    }
};
