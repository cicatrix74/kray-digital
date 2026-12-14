// Interactive Outages Map of Dnipro (Leaflet.js + CartoDB Dark Matter)
(function() {
  let map = null;
  let polygonLayers = [];
  let userMarker = null;

  // Райони та мікрорайони Дніпра з гео-полігонами та підгрупами ДТЕК
  const DNIPRO_DISTRICTS = [
    {
      id: 'mandrykivka',
      name: 'Мандриківка / Перемога-3',
      subgroup: '17.1',
      center: [48.436, 35.062],
      polygon: [
        [48.445, 35.056],
        [48.445, 35.067],
        [48.436, 35.069],
        [48.427, 35.070],
        [48.427, 35.056],
        [48.436, 35.054]
      ]
    },
    {
      id: 'peremoga_1_3',
      name: 'ж/м Перемога (1 - 2)',
      subgroup: '17.1',
      center: [48.449, 35.059],
      polygon: [
        [48.454, 35.054],
        [48.451, 35.065],
        [48.445, 35.066],
        [48.445, 35.053]
      ]
    },
    {
      id: 'peremoga_4_5',
      name: 'ж/м Перемога (4 - 5)',
      subgroup: '17.1',
      center: [48.420, 35.065],
      polygon: [
        [48.427, 35.059],
        [48.427, 35.070],
        [48.414, 35.073],
        [48.414, 35.058]
      ]
    },
    {
      id: 'peremoga_6',
      name: 'ж/м Перемога-6 / Пд. міст',
      subgroup: '17.1',
      center: [48.406, 35.069],
      polygon: [
        [48.414, 35.061],
        [48.414, 35.074],
        [48.399, 35.077],
        [48.399, 35.062]
      ]
    },
    {
      id: 'sokil',
      name: 'ж/м Сокіл (1, 2)',
      subgroup: '17.1',
      center: [48.418, 35.055],
      polygon: [
        [48.426, 35.050],
        [48.425, 35.068],
        [48.410, 35.066],
        [48.412, 35.046]
      ]
    },
    {
      id: 'centre_yavornytsky',
      name: 'Центр / просп. Дмитра Яворницького',
      subgroup: '17.1',
      center: [48.464, 35.045],
      polygon: [
        [48.472, 35.035],
        [48.470, 35.055],
        [48.458, 35.058],
        [48.456, 35.032]
      ]
    },
    {
      id: 'nagirny',
      name: 'Нагірний / Парк Шевченка / ДНУ',
      subgroup: '17.1',
      center: [48.458, 35.062],
      polygon: [
        [48.465, 35.056],
        [48.463, 35.070],
        [48.451, 35.067],
        [48.453, 35.054]
      ]
    },
    {
      id: 'gagarina_pidstantsiya',
      name: 'просп. Науки (Гагаріна) / Підстанція',
      subgroup: '17.1',
      center: [48.432, 35.035],
      polygon: [
        [48.448, 35.035],
        [48.445, 35.050],
        [48.422, 35.044],
        [48.425, 35.025]
      ]
    },
    {
      id: 'topolya_1',
      name: 'ж/м Тополя-1',
      subgroup: '17.1',
      center: [48.397, 35.025],
      polygon: [
        [48.405, 35.020],
        [48.403, 35.035],
        [48.392, 35.034],
        [48.393, 35.018]
      ]
    },
    {
      id: 'topolya_2_3',
      name: 'ж/м Тополя (2, 3) / Терра',
      subgroup: '17.1',
      center: [48.388, 35.028],
      polygon: [
        [48.392, 35.018],
        [48.392, 35.038],
        [48.378, 35.036],
        [48.380, 35.015]
      ]
    },
    {
      id: 'polya_kirova',
      name: 'просп. Олександра Поля (Кірова)',
      subgroup: '15.1',
      center: [48.452, 35.022],
      polygon: [
        [48.465, 35.022],
        [48.462, 35.032],
        [48.438, 35.026],
        [48.440, 35.016]
      ]
    },
    {
      id: 'robocha',
      name: 'вул. Робоча / Каверіна',
      subgroup: '13.1',
      center: [48.451, 35.002],
      polygon: [
        [48.468, 35.005],
        [48.465, 35.016],
        [48.438, 35.008],
        [48.440, 34.996]
      ]
    },
    {
      id: 'titova',
      name: 'вул. Титова / Метеор / Аполло',
      subgroup: '15.1',
      center: [48.435, 35.011],
      polygon: [
        [48.440, 35.000],
        [48.440, 35.025],
        [48.428, 35.022],
        [48.428, 34.998]
      ]
    },
    {
      id: 'kvartal_12',
      name: '12 Квартал / просп. Б. Хмельницького',
      subgroup: '15.1',
      center: [48.415, 35.008],
      polygon: [
        [48.428, 34.998],
        [48.428, 35.020],
        [48.400, 35.015],
        [48.402, 34.992]
      ]
    },
    {
      id: 'chervony_kamin',
      name: 'ж/м Червоний Камінь',
      subgroup: '13.1',
      center: [48.488, 34.965],
      polygon: [
        [48.498, 34.956],
        [48.498, 34.978],
        [48.476, 34.974],
        [48.476, 34.954]
      ]
    },
    {
      id: 'pokrovsky',
      name: 'ж/м Покровський (Комунар)',
      subgroup: '13.1',
      center: [48.484, 34.945],
      polygon: [
        [48.496, 34.936],
        [48.496, 34.956],
        [48.473, 34.954],
        [48.473, 34.934]
      ]
    },
    {
      id: 'parus',
      name: 'ж/м Парус (1, 2)',
      subgroup: '13.1',
      center: [48.482, 34.922],
      polygon: [
        [48.494, 34.910],
        [48.495, 34.936],
        [48.472, 34.934],
        [48.470, 34.910]
      ]
    },
    {
      id: 'mazepy',
      name: 'просп. Івана Мазепи / Нігояна',
      subgroup: '15.1',
      center: [48.465, 34.985],
      polygon: [
        [48.476, 34.975],
        [48.475, 35.002],
        [48.452, 34.995],
        [48.455, 34.968]
      ]
    },
    {
      id: 'vokzal',
      name: 'Вокзали / Старомостова / Озерка',
      subgroup: '15.1',
      center: [48.475, 35.020],
      polygon: [
        [48.484, 35.010],
        [48.482, 35.035],
        [48.468, 35.030],
        [48.470, 35.005]
      ]
    },
    {
      id: 'sonyachny',
      name: 'ж/м Сонячний / ТРЦ Вавилон',
      subgroup: '16.1',
      center: [48.482, 35.062],
      polygon: [
        [48.488, 35.050],
        [48.487, 35.076],
        [48.476, 35.074],
        [48.478, 35.048]
      ]
    },
    {
      id: 'slobozhansky',
      name: 'просп. Слобожанський (Правди)',
      subgroup: '16.1',
      center: [48.498, 35.072],
      polygon: [
        [48.515, 35.060],
        [48.512, 35.082],
        [48.484, 35.078],
        [48.486, 35.056]
      ]
    },
    {
      id: 'kalynova_kosiora',
      name: 'вул. Калинова / Петра Калнишевського',
      subgroup: '16.1',
      center: [48.512, 35.072],
      polygon: [
        [48.525, 35.050],
        [48.522, 35.095],
        [48.505, 35.092],
        [48.508, 35.048]
      ]
    },
    {
      id: 'livoberezhny',
      name: 'ж/м Лівобережний (1-3) / Караван',
      subgroup: '14.1',
      center: [48.538, 35.025],
      polygon: [
        [48.556, 35.008],
        [48.552, 35.045],
        [48.525, 35.042],
        [48.528, 35.005]
      ]
    },
    {
      id: 'prydniprovsk',
      name: 'ж/м Придніпровськ',
      subgroup: '18.1',
      center: [48.405, 35.130],
      polygon: [
        [48.416, 35.120],
        [48.415, 35.145],
        [48.393, 35.140],
        [48.395, 35.118]
      ]
    },
    {
      id: 'lomyvsky_kamyansky',
      name: 'ж/м Ломівський / Кам\'янський (Фрунзенський)',
      subgroup: '14.1',
      center: [48.511, 34.978],
      polygon: [
        [48.522, 34.962],
        [48.520, 34.995],
        [48.501, 34.992],
        [48.503, 34.960]
      ]
    },
    {
      id: 'amur_peredova',
      name: 'Амур / вул. Передова / Мануйлівський',
      subgroup: '14.1',
      center: [48.496, 35.020],
      polygon: [
        [48.508, 35.000],
        [48.506, 35.042],
        [48.486, 35.038],
        [48.488, 34.998]
      ]
    },
    {
      id: 'klochko_berezynka',
      name: 'ж/м Клочко-6 / Березинка / Янтарна',
      subgroup: '14.1',
      center: [48.516, 35.038],
      polygon: [
        [48.526, 35.025],
        [48.525, 35.052],
        [48.506, 35.048],
        [48.508, 35.022]
      ]
    },
    {
      id: 'kaidaky_svobody',
      name: 'Кайдаки / просп. Свободи',
      subgroup: '13.1',
      center: [48.479, 34.992],
      polygon: [
        [48.486, 34.978],
        [48.484, 35.008],
        [48.472, 35.005],
        [48.474, 34.976]
      ]
    },
    {
      id: 'pivnichny',
      name: 'ж/м Північний / Нижньодніпровськ-Вузол',
      subgroup: '18.1',
      center: [48.508, 35.118],
      polygon: [
        [48.520, 35.096],
        [48.518, 35.140],
        [48.496, 35.136],
        [48.498, 35.094]
      ]
    },
    {
      id: 'nyzhnodniprovsk_malynovskoho',
      name: 'Нижньодніпровськ / Сонячна Набережна',
      subgroup: '16.1',
      center: [48.485, 35.096],
      polygon: [
        [48.495, 35.078],
        [48.494, 35.118],
        [48.477, 35.114],
        [48.476, 35.076]
      ]
    },
    {
      id: 'igren',
      name: 'Стара Ігрень / Рибальське',
      subgroup: '18.1',
      center: [48.449, 35.160],
      polygon: [
        [48.462, 35.142],
        [48.460, 35.180],
        [48.436, 35.176],
        [48.438, 35.138]
      ]
    },
    {
      id: 'zakhidny',
      name: 'ж/м Західний',
      subgroup: '15.1',
      center: [48.460, 34.952],
      polygon: [
        [48.470, 34.936],
        [48.468, 34.968],
        [48.450, 34.965],
        [48.452, 34.934]
      ]
    },
    {
      id: 'myrny',
      name: 'ж/м Мирний / Краснопілля',
      subgroup: '17.1',
      center: [48.389, 35.000],
      polygon: [
        [48.400, 34.988],
        [48.399, 35.014],
        [48.378, 35.012],
        [48.380, 34.985]
      ]
    },
    // Обласні міста та громади (черги 1.1 – 12.1)
    {
      id: 'oblast_pidgorodne',
      name: 'м. Підгородне / Слобожанське',
      subgroup: '1.1',
      center: [48.578, 35.105],
      polygon: [
        [48.605, 35.070],
        [48.605, 35.145],
        [48.555, 35.145],
        [48.555, 35.070]
      ]
    },
    {
      id: 'oblast_samar',
      name: 'м. Самар (Новомосковськ)',
      subgroup: '2.1',
      center: [48.638, 35.255],
      polygon: [
        [48.670, 35.205],
        [48.670, 35.305],
        [48.605, 35.305],
        [48.605, 35.205]
      ]
    },
    {
      id: 'oblast_synelnykove',
      name: 'м. Синельникове',
      subgroup: '3.1',
      center: [48.318, 35.512],
      polygon: [
        [48.350, 35.465],
        [48.350, 35.560],
        [48.285, 35.560],
        [48.285, 35.465]
      ]
    },
    {
      id: 'oblast_pavlograd',
      name: 'м. Павлоград',
      subgroup: '4.1',
      center: [48.534, 35.870],
      polygon: [
        [48.575, 35.815],
        [48.575, 35.925],
        [48.495, 35.925],
        [48.495, 35.815]
      ]
    },
    {
      id: 'oblast_ternivka',
      name: 'м. Тернівка / Першотравенськ',
      subgroup: '5.1',
      center: [48.518, 36.085],
      polygon: [
        [48.555, 36.030],
        [48.555, 36.140],
        [48.485, 36.140],
        [48.485, 36.030]
      ]
    },
    {
      id: 'oblast_kamianske',
      name: 'м. Кам’янське (Лівий / Правий берег)',
      subgroup: '6.1',
      center: [48.518, 34.612],
      polygon: [
        [48.565, 34.550],
        [48.565, 34.680],
        [48.475, 34.680],
        [48.475, 34.550]
      ]
    },
    {
      id: 'oblast_vilnohirsk',
      name: 'м. Вільногірськ / Верхівцеве',
      subgroup: '7.1',
      center: [48.478, 34.025],
      polygon: [
        [48.515, 33.975],
        [48.515, 34.080],
        [48.440, 34.080],
        [48.440, 33.975]
      ]
    },
    {
      id: 'oblast_kryvyi_rih_center',
      name: 'м. Кривий Ріг (Центр / Соцмісто)',
      subgroup: '8.1',
      center: [47.910, 33.390],
      polygon: [
        [47.965, 33.320],
        [47.965, 33.460],
        [47.860, 33.460],
        [47.860, 33.320]
      ]
    },
    {
      id: 'oblast_kryvyi_rih_north',
      name: 'м. Кривий Ріг (Північ / СевГОК)',
      subgroup: '9.1',
      center: [48.065, 33.485],
      polygon: [
        [48.115, 33.420],
        [48.115, 33.550],
        [48.015, 33.550],
        [48.015, 33.420]
      ]
    },
    {
      id: 'oblast_zhovti_vody',
      name: 'м. Жовті Води / П’ятихатки',
      subgroup: '10.1',
      center: [48.352, 33.505],
      polygon: [
        [48.395, 33.450],
        [48.395, 33.560],
        [48.310, 33.560],
        [48.310, 33.450]
      ]
    },
    {
      id: 'oblast_nikopol',
      name: 'м. Нікополь',
      subgroup: '7.1',
      center: [47.575, 34.385],
      polygon: [
        [47.620, 34.315],
        [47.620, 34.455],
        [47.530, 34.455],
        [47.530, 34.315]
      ]
    },
    {
      id: 'oblast_marhanets',
      name: 'м. Марганець',
      subgroup: '4.1',
      center: [47.648, 34.625],
      polygon: [
        [47.690, 34.565],
        [47.690, 34.690],
        [47.605, 34.690],
        [47.605, 34.565]
      ]
    },
    {
      id: 'oblast_pokrov',
      name: 'м. Покров',
      subgroup: '11.1',
      center: [47.655, 34.084],
      polygon: [
        [47.695, 34.030],
        [47.695, 34.140],
        [47.615, 34.140],
        [47.615, 34.030]
      ]
    },
    {
      id: 'oblast_tomakivka',
      name: 'смт Томаківка',
      subgroup: '12.1',
      center: [47.815, 34.745],
      polygon: [
        [47.850, 34.695],
        [47.850, 34.795],
        [47.780, 34.795],
        [47.780, 34.695]
      ]
    },
    {
      id: 'oblast_petrykivka',
      name: 'смт Петриківка',
      subgroup: '17.1',
      center: [48.728, 34.628],
      polygon: [
        [48.758, 34.585],
        [48.758, 34.675],
        [48.698, 34.675],
        [48.698, 34.585]
      ]
    },
    {
      id: 'oblast_verkhnodniprovsk',
      name: 'м. Верхньодніпровськ',
      subgroup: '1.1',
      center: [48.645, 34.342],
      polygon: [
        [48.675, 34.295],
        [48.675, 34.390],
        [48.615, 34.390],
        [48.615, 34.295]
      ]
    },
    {
      id: 'oblast_tsarychanka',
      name: 'смт Царичанка',
      subgroup: '13.1',
      center: [48.943, 34.482],
      polygon: [
        [48.975, 34.435],
        [48.975, 34.530],
        [48.912, 34.530],
        [48.912, 34.435]
      ]
    },
    {
      id: 'oblast_mahdalynivka',
      name: 'смт Магдалинівка',
      subgroup: '15.1',
      center: [48.921, 34.918],
      polygon: [
        [48.952, 34.872],
        [48.952, 34.965],
        [48.890, 34.965],
        [48.890, 34.872]
      ]
    },
    {
      id: 'oblast_pereshchepyne',
      name: 'м. Перещепине',
      subgroup: '14.1',
      center: [49.016, 35.367],
      polygon: [
        [49.048, 35.320],
        [49.048, 35.415],
        [48.985, 35.415],
        [48.985, 35.320]
      ]
    },
    {
      id: 'oblast_obukhivka',
      name: 'смт Обухівка',
      subgroup: '14.1',
      center: [48.545, 34.875],
      polygon: [
        [48.572, 34.835],
        [48.572, 34.915],
        [48.518, 34.915],
        [48.518, 34.835]
      ]
    },
    {
      id: 'oblast_krynychky',
      name: 'смт Кринички',
      subgroup: '13.1',
      center: [48.374, 34.462],
      polygon: [
        [48.405, 34.415],
        [48.405, 34.510],
        [48.342, 34.510],
        [48.342, 34.415]
      ]
    },
    {
      id: 'oblast_solone',
      name: 'смт Солоне',
      subgroup: '13.1',
      center: [48.208, 34.868],
      polygon: [
        [48.240, 34.820],
        [48.240, 34.915],
        [48.176, 34.915],
        [48.176, 34.820]
      ]
    },
    {
      id: 'oblast_vasylkivka',
      name: 'смт Васильківка',
      subgroup: '13.1',
      center: [48.204, 36.020],
      polygon: [
        [48.236, 35.972],
        [48.236, 36.068],
        [48.172, 36.068],
        [48.172, 35.972]
      ]
    },
    {
      id: 'oblast_pokrovske',
      name: 'смт Покровське',
      subgroup: '1.1',
      center: [47.983, 36.235],
      polygon: [
        [48.015, 36.185],
        [48.015, 36.285],
        [47.950, 36.285],
        [47.950, 36.185]
      ]
    },
    {
      id: 'oblast_apostolove',
      name: 'м. Апостолове',
      subgroup: '8.1',
      center: [47.661, 33.713],
      polygon: [
        [47.695, 33.662],
        [47.695, 33.765],
        [47.628, 33.765],
        [47.628, 33.662]
      ]
    },
    {
      id: 'oblast_shyroke',
      name: 'смт Широке',
      subgroup: '8.1',
      center: [47.684, 33.258],
      polygon: [
        [47.716, 33.210],
        [47.716, 33.306],
        [47.652, 33.306],
        [47.652, 33.210]
      ]
    },
    {
      id: 'oblast_pyatykhatky',
      name: 'м. П’ятихатки',
      subgroup: '10.1',
      center: [48.414, 33.705],
      polygon: [
        [48.448, 33.655],
        [48.448, 33.755],
        [48.380, 33.755],
        [48.380, 33.655]
      ]
    },
    {
      id: 'oblast_lykhivka',
      name: 'смт Лихівка',
      subgroup: '7.1',
      center: [48.672, 33.918],
      polygon: [
        [48.704, 33.870],
        [48.704, 33.966],
        [48.640, 33.966],
        [48.640, 33.870]
      ]
    },
    {
      id: 'oblast_bozhedarivka',
      name: 'смт Божедарівка',
      subgroup: '12.1',
      center: [48.234, 34.105],
      polygon: [
        [48.266, 34.057],
        [48.266, 34.153],
        [48.202, 34.153],
        [48.202, 34.057]
      ]
    },
    {
      id: 'oblast_sofiivka',
      name: 'смт Софіївка',
      subgroup: '11.1',
      center: [48.055, 33.872],
      polygon: [
        [48.088, 33.822],
        [48.088, 33.922],
        [48.022, 33.922],
        [48.022, 33.822]
      ]
    },
    {
      id: 'oblast_lozuvatka',
      name: 'с. Лозуватка',
      subgroup: '9.1',
      center: [48.054, 33.285],
      polygon: [
        [48.086, 33.237],
        [48.086, 33.333],
        [48.022, 33.333],
        [48.022, 33.237]
      ]
    },
    {
      id: 'oblast_zelenodolsk',
      name: 'м. Зеленодольськ',
      subgroup: '10.1',
      center: [47.567, 33.646],
      polygon: [
        [47.599, 33.598],
        [47.599, 33.694],
        [47.535, 33.694],
        [47.535, 33.598]
      ]
    },
    {
      id: 'oblast_radushne',
      name: 'смт Радушне',
      subgroup: '16.1',
      center: [47.828, 33.480],
      polygon: [
        [47.860, 33.432],
        [47.860, 33.528],
        [47.796, 33.528],
        [47.796, 33.432]
      ]
    },
    {
      id: 'oblast_novopokrovka',
      name: 'смт Новопокровка',
      subgroup: '15.1',
      center: [48.048, 34.482],
      polygon: [
        [48.080, 34.434],
        [48.080, 34.530],
        [48.016, 34.530],
        [48.016, 34.434]
      ]
    },
    {
      id: 'oblast_viiskove',
      name: 'с. Військове / Микільське',
      subgroup: '16.1',
      center: [48.185, 35.150],
      polygon: [
        [48.217, 35.102],
        [48.217, 35.198],
        [48.153, 35.198],
        [48.153, 35.102]
      ]
    },
    {
      id: 'oblast_slavhorod',
      name: 'смт Славгород',
      subgroup: '5.1',
      center: [48.202, 35.475],
      polygon: [
        [48.234, 35.427],
        [48.234, 35.523],
        [48.170, 35.523],
        [48.170, 35.427]
      ]
    },
    {
      id: 'oblast_ilarionove',
      name: 'смт Іларіонове',
      subgroup: '4.1',
      center: [48.405, 35.275],
      polygon: [
        [48.435, 35.228],
        [48.435, 35.322],
        [48.375, 35.322],
        [48.375, 35.228]
      ]
    },
    {
      id: 'oblast_mohyliv',
      name: 'с. Могилів',
      subgroup: '16.1',
      center: [48.795, 34.555],
      polygon: [
        [48.827, 34.507],
        [48.827, 34.603],
        [48.763, 34.603],
        [48.763, 34.507]
      ]
    },
    {
      id: 'oblast_kotovka',
      name: 'с. Котовка / Гупалівка',
      subgroup: '18.1',
      center: [49.115, 34.905],
      polygon: [
        [49.147, 34.857],
        [49.147, 34.953],
        [49.083, 34.953],
        [49.083, 34.857]
      ]
    },
    {
      id: 'oblast_hubynykha',
      name: 'смт Губиниха',
      subgroup: '6.1',
      center: [48.805, 35.255],
      polygon: [
        [48.837, 35.207],
        [48.837, 35.303],
        [48.773, 35.303],
        [48.773, 35.207]
      ]
    },
    {
      id: 'oblast_znamenivka',
      name: 'с. Знаменівка',
      subgroup: '18.1',
      center: [48.635, 35.465],
      polygon: [
        [48.667, 35.417],
        [48.667, 35.513],
        [48.603, 35.513],
        [48.603, 35.417]
      ]
    },
    {
      id: 'oblast_yurivka',
      name: 'смт Юр’ївка',
      subgroup: '3.1',
      center: [48.732, 35.978],
      polygon: [
        [48.764, 35.930],
        [48.764, 36.026],
        [48.700, 36.026],
        [48.700, 35.930]
      ]
    },
    {
      id: 'oblast_viazivok',
      name: 'с. В’язівок',
      subgroup: '16.1',
      center: [48.650, 35.690],
      polygon: [
        [48.682, 35.642],
        [48.682, 35.738],
        [48.618, 35.738],
        [48.618, 35.642]
      ]
    },
    {
      id: 'oblast_troitske',
      name: 'с. Троїцьке',
      subgroup: '11.1',
      center: [48.405, 35.875],
      polygon: [
        [48.437, 35.827],
        [48.437, 35.923],
        [48.373, 35.923],
        [48.373, 35.827]
      ]
    },
    {
      id: 'oblast_pysmenne',
      name: 'смт Письменне',
      subgroup: '9.1',
      center: [48.202, 35.795],
      polygon: [
        [48.234, 35.747],
        [48.234, 35.843],
        [48.170, 35.843],
        [48.170, 35.747]
      ]
    },
    {
      id: 'oblast_petropavlivka',
      name: 'смт Петропавлівка',
      subgroup: '6.1',
      center: [48.455, 36.438],
      polygon: [
        [48.487, 36.390],
        [48.487, 36.486],
        [48.423, 36.486],
        [48.423, 36.390]
      ]
    },
    {
      id: 'oblast_mykolaivka_east',
      name: 'с. Миколаївка / Брагинівка',
      subgroup: '12.1',
      center: [48.415, 36.240],
      polygon: [
        [48.447, 36.192],
        [48.447, 36.288],
        [48.383, 36.288],
        [48.383, 36.192]
      ]
    },
    {
      id: 'oblast_mezhova',
      name: 'смт Межова',
      subgroup: '15.1',
      center: [48.255, 36.735],
      polygon: [
        [48.287, 36.687],
        [48.287, 36.783],
        [48.223, 36.783],
        [48.223, 36.687]
      ]
    },
    {
      id: 'oblast_demuryne',
      name: 'смт Демурине / Просяна',
      subgroup: '18.1',
      center: [48.165, 36.465],
      polygon: [
        [48.197, 36.417],
        [48.197, 36.513],
        [48.133, 36.513],
        [48.133, 36.417]
      ]
    },
    {
      id: 'oblast_velykomykhailivka',
      name: 'с. Великомихайлівка',
      subgroup: '2.1',
      center: [47.968, 36.468],
      polygon: [
        [48.000, 36.420],
        [48.000, 36.516],
        [47.936, 36.516],
        [47.936, 36.420]
      ]
    },
    {
      id: 'oblast_balivka',
      name: 'с. Балівка',
      subgroup: '17.1',
      center: [48.622, 34.812],
      polygon: [
        [48.648, 34.772],
        [48.648, 34.852],
        [48.596, 34.852],
        [48.596, 34.772]
      ]
    },
    {
      id: 'oblast_partizanske',
      name: 'с. Партизанське',
      subgroup: '1.1',
      center: [48.618, 34.935],
      polygon: [
        [48.644, 34.895],
        [48.644, 34.975],
        [48.592, 34.975],
        [48.592, 34.895]
      ]
    },
    {
      id: 'oblast_karnaukhivka',
      name: 'смт Карнаухівка',
      subgroup: '6.1',
      center: [48.468, 34.742],
      polygon: [
        [48.494, 34.702],
        [48.494, 34.782],
        [48.442, 34.782],
        [48.442, 34.702]
      ]
    },
    {
      id: 'oblast_shulhivka',
      name: 'с. Шульгівка',
      subgroup: '17.1',
      center: [48.742, 34.395],
      polygon: [
        [48.770, 34.350],
        [48.770, 34.440],
        [48.714, 34.440],
        [48.714, 34.350]
      ]
    },
    {
      id: 'oblast_kytaihorod',
      name: 'с. Китайгород',
      subgroup: '13.1',
      center: [48.922, 34.375],
      polygon: [
        [48.950, 34.330],
        [48.950, 34.420],
        [48.894, 34.420],
        [48.894, 34.330]
      ]
    },
    {
      id: 'oblast_priadivka',
      name: 'с. Прядівка / Оленівка',
      subgroup: '15.1',
      center: [48.952, 34.705],
      polygon: [
        [48.980, 34.660],
        [48.980, 34.750],
        [48.924, 34.750],
        [48.924, 34.660]
      ]
    },
    {
      id: 'oblast_lychkove',
      name: 'с. Личкове',
      subgroup: '2.1',
      center: [49.025, 35.125],
      polygon: [
        [49.053, 35.080],
        [49.053, 35.170],
        [48.997, 35.170],
        [48.997, 35.080]
      ]
    },
    {
      id: 'oblast_holubivka',
      name: 'с. Голубівка',
      subgroup: '14.1',
      center: [48.888, 35.335],
      polygon: [
        [48.916, 35.290],
        [48.916, 35.380],
        [48.860, 35.380],
        [48.860, 35.290]
      ]
    },
    {
      id: 'oblast_popasne',
      name: 'с. Попасне',
      subgroup: '14.1',
      center: [48.785, 35.565],
      polygon: [
        [48.813, 35.520],
        [48.813, 35.610],
        [48.757, 35.610],
        [48.757, 35.520]
      ]
    },
    {
      id: 'oblast_orlivshchyna',
      name: 'с. Орлівщина / Піщанка',
      subgroup: '2.1',
      center: [48.622, 35.345],
      polygon: [
        [48.650, 35.300],
        [48.650, 35.390],
        [48.594, 35.390],
        [48.594, 35.300]
      ]
    },
    {
      id: 'oblast_sursko_lytovske',
      name: 'с. Сурсько-Литовське',
      subgroup: '13.1',
      center: [48.332, 34.938],
      polygon: [
        [48.360, 34.893],
        [48.360, 34.983],
        [48.304, 34.983],
        [48.304, 34.893]
      ]
    },
    {
      id: 'oblast_novooleksandrivka',
      name: 'с. Новоолександрівка',
      subgroup: '14.1',
      center: [48.348, 35.025],
      polygon: [
        [48.374, 34.985],
        [48.374, 35.065],
        [48.322, 35.065],
        [48.322, 34.985]
      ]
    },
    {
      id: 'oblast_liubymivka',
      name: 'с. Любимівка',
      subgroup: '3.1',
      center: [48.385, 35.165],
      polygon: [
        [48.411, 35.125],
        [48.411, 35.205],
        [48.359, 35.205],
        [48.359, 35.125]
      ]
    },
    {
      id: 'oblast_bashmachka',
      name: 'с. Башмачка',
      subgroup: '12.1',
      center: [48.148, 34.985],
      polygon: [
        [48.176, 34.940],
        [48.176, 35.030],
        [48.120, 35.030],
        [48.120, 34.940]
      ]
    },
    {
      id: 'oblast_auly',
      name: 'смт Аули',
      subgroup: '6.1',
      center: [48.558, 34.472],
      polygon: [
        [48.584, 34.432],
        [48.584, 34.512],
        [48.532, 34.512],
        [48.532, 34.432]
      ]
    },
    {
      id: 'oblast_dniprovske',
      name: 'смт Дніпровське',
      subgroup: '1.1',
      center: [48.598, 34.442],
      polygon: [
        [48.624, 34.402],
        [48.624, 34.482],
        [48.572, 34.482],
        [48.572, 34.402]
      ]
    },
    {
      id: 'oblast_verkhivtseve',
      name: 'м. Верхівцеве',
      subgroup: '7.1',
      center: [48.485, 34.252],
      polygon: [
        [48.513, 34.207],
        [48.513, 34.297],
        [48.457, 34.297],
        [48.457, 34.207]
      ]
    },
    {
      id: 'oblast_saksahan',
      name: 'с. Саксагань / Вишневе',
      subgroup: '9.1',
      center: [48.385, 33.875],
      polygon: [
        [48.413, 33.830],
        [48.413, 33.920],
        [48.357, 33.920],
        [48.357, 33.830]
      ]
    },
    {
      id: 'oblast_zatyshne',
      name: 'с. Затишне',
      subgroup: '12.1',
      center: [48.275, 34.305],
      polygon: [
        [48.303, 34.260],
        [48.303, 34.350],
        [48.247, 34.350],
        [48.247, 34.260]
      ]
    },
    {
      id: 'oblast_myshuryn_rih',
      name: 'с. Мишурин Ріг',
      subgroup: '7.1',
      center: [48.832, 33.952],
      polygon: [
        [48.860, 33.907],
        [48.860, 33.997],
        [48.804, 33.997],
        [48.804, 33.907]
      ]
    },
    {
      id: 'oblast_inhulets',
      name: 'м. Кривий Ріг (Інгулець)',
      subgroup: '16.1',
      center: [47.675, 33.155],
      polygon: [
        [47.705, 33.110],
        [47.705, 33.200],
        [47.645, 33.200],
        [47.645, 33.110]
      ]
    },
    {
      id: 'oblast_vakulove',
      name: 'с. Вакулове',
      subgroup: '11.1',
      center: [47.822, 33.915],
      polygon: [
        [47.850, 33.870],
        [47.850, 33.960],
        [47.794, 33.960],
        [47.794, 33.870]
      ]
    },
    {
      id: 'oblast_marianske',
      name: 'с. Мар’янське',
      subgroup: '10.1',
      center: [47.552, 33.945],
      polygon: [
        [47.580, 33.900],
        [47.580, 33.990],
        [47.524, 33.990],
        [47.524, 33.900]
      ]
    },
    {
      id: 'oblast_nyva_trudova',
      name: 'с. Нива Трудова',
      subgroup: '8.1',
      center: [47.745, 33.630],
      polygon: [
        [47.773, 33.585],
        [47.773, 33.675],
        [47.717, 33.675],
        [47.717, 33.585]
      ]
    },
    {
      id: 'oblast_novopillia',
      name: 'с. Новопілля / Глеюватка',
      subgroup: '9.1',
      center: [47.965, 33.560],
      polygon: [
        [47.993, 33.515],
        [47.993, 33.605],
        [47.937, 33.605],
        [47.937, 33.515]
      ]
    },
    {
      id: 'oblast_chervonohryhorivka',
      name: 'смт Червоногригорівка',
      subgroup: '7.1',
      center: [47.622, 34.525],
      polygon: [
        [47.650, 34.480],
        [47.650, 34.570],
        [47.594, 34.570],
        [47.594, 34.480]
      ]
    },
    {
      id: 'oblast_pershotravneve_nik',
      name: 'с. Першотравневе (Нікопольський р-н)',
      subgroup: '11.1',
      center: [47.775, 34.185],
      polygon: [
        [47.803, 34.140],
        [47.803, 34.230],
        [47.747, 34.230],
        [47.747, 34.140]
      ]
    },
    {
      id: 'oblast_vyshchetarasivka',
      name: 'с. Вищетарасівка',
      subgroup: '4.1',
      center: [47.575, 34.865],
      polygon: [
        [47.603, 34.820],
        [47.603, 34.910],
        [47.547, 34.910],
        [47.547, 34.820]
      ]
    },
    {
      id: 'oblast_bohdanivka',
      name: 'с. Богданівка',
      subgroup: '5.1',
      center: [48.498, 36.010],
      polygon: [
        [48.526, 35.965],
        [48.526, 36.055],
        [48.470, 36.055],
        [48.470, 35.965]
      ]
    },
    {
      id: 'oblast_mezhyrich',
      name: 'с. Межиріч / Вербки',
      subgroup: '4.1',
      center: [48.575, 35.755],
      polygon: [
        [48.603, 35.710],
        [48.603, 35.800],
        [48.547, 35.800],
        [48.547, 35.710]
      ]
    },
    {
      id: 'oblast_varvarivka',
      name: 'с. Варварівка / Чернявщина',
      subgroup: '3.1',
      center: [48.725, 36.145],
      polygon: [
        [48.753, 36.100],
        [48.753, 36.190],
        [48.697, 36.190],
        [48.697, 36.100]
      ]
    },
    {
      id: 'oblast_shakhtarske',
      name: 'м. Шахтарське (Першотравенськ)',
      subgroup: '5.1',
      center: [48.348, 36.405],
      polygon: [
        [48.378, 36.358],
        [48.378, 36.452],
        [48.318, 36.452],
        [48.318, 36.358]
      ]
    },
    {
      id: 'oblast_rozdory',
      name: 'смт Роздори',
      subgroup: '3.1',
      center: [48.318, 35.725],
      polygon: [
        [48.346, 35.680],
        [48.346, 35.770],
        [48.290, 35.770],
        [48.290, 35.680]
      ]
    },
    {
      id: 'oblast_chaplyne',
      name: 'смт Чаплине',
      subgroup: '13.1',
      center: [48.128, 36.228],
      polygon: [
        [48.156, 36.183],
        [48.156, 36.273],
        [48.100, 36.273],
        [48.100, 36.183]
      ]
    },
    {
      id: 'oblast_slovianka',
      name: 'с. Слов’янка',
      subgroup: '14.1',
      center: [48.355, 36.680],
      polygon: [
        [48.383, 36.635],
        [48.383, 36.725],
        [48.327, 36.725],
        [48.327, 36.635]
      ]
    },
    {
      id: 'oblast_novopavlivka',
      name: 'с. Новопавлівка',
      subgroup: '15.1',
      center: [48.135, 36.795],
      polygon: [
        [48.163, 36.750],
        [48.163, 36.840],
        [48.107, 36.840],
        [48.107, 36.750]
      ]
    },
    {
      id: 'oblast_malomykhailivka',
      name: 'с. Маломихайлівка',
      subgroup: '1.1',
      center: [48.075, 36.385],
      polygon: [
        [48.103, 36.340],
        [48.103, 36.430],
        [48.047, 36.430],
        [48.047, 36.340]
      ]
    }
  ];

  function getStatusColor(status) {
    if (status === 'off' || status === 'off-first' || status === 'off-second') return { fill: '#ef4444', stroke: '#dc2626' };
    if (status === 'maybe') return { fill: '#f59e0b', stroke: '#d97706' };
    return { fill: '#10b981', stroke: '#059669' };
  }

  function getSubgroupCurrentStatus(subgroup) {
    if (window.systemStatus && window.systemStatus.mode === 'emergency') {
      return 'emergency';
    }
    if (window.scheduleData && window.scheduleData.today && window.scheduleData.todayMatrix) {
      const currentHour = new Date().getHours();
      const pattern = window.scheduleData.todayMatrix[subgroup];
      if (pattern && pattern[currentHour]) {
        return pattern[currentHour];
      }
    }
    return 'on';
  }

  function initDniproMap() {
    const mapContainer = document.getElementById('dniproMap');
    if (!mapContainer || typeof L === 'undefined') return;

    // Центр Дніпра
    map = L.map('dniproMap', {
      center: [48.464, 35.045],
      zoom: 12,
      minZoom: 7,
      maxZoom: 17,
      zoomControl: true,
      attributionControl: false
    });

    // OpenStreetMap with dark mode CSS filter (no API key required, 100% reliable)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    const btnDnipro = document.getElementById('btnMapDnipro');
    const btnOblast = document.getElementById('btnMapOblast');
    if (btnDnipro && btnOblast) {
      btnDnipro.addEventListener('click', () => {
        btnDnipro.classList.add('is-active');
        btnOblast.classList.remove('is-active');
        map.flyTo([48.464, 35.045], 12, { duration: 0.7 });
      });
      btnOblast.addEventListener('click', () => {
        btnOblast.classList.add('is-active');
        btnDnipro.classList.remove('is-active');
        map.flyToBounds([[47.45, 33.15], [49.18, 36.82]], { padding: [24, 24], duration: 0.7 });
      });
    }

    renderDistrictPolygons();
  }

  function renderDistrictPolygons() {
    if (!map) return;

    // Очистити старі
    polygonLayers.forEach(l => map.removeLayer(l));
    polygonLayers = [];

    const isEmergency = window.systemStatus && window.systemStatus.mode === 'emergency';
    const activeSubgroup = window.currentGroup || '';

    DNIPRO_DISTRICTS.forEach(d => {
      const status = isEmergency ? 'emergency' : getSubgroupCurrentStatus(d.subgroup);
      const isSelected = d.subgroup === activeSubgroup;

      let fillColor = '#10b981';
      let strokeColor = '#059669';
      let fillOpacity = 0.35;
      let statusText = window.i18n ? window.i18n.t('mapTooltipOn') : '🟢 Світло є (гарантовано)';

      if (isEmergency) {
        fillColor = '#ef4444';
        strokeColor = '#b91c1c';
        fillOpacity = 0.25;
        statusText = window.i18n ? window.i18n.t('mapTooltipEmergency') : '🚨 Аварійні відключення (графік не діє)';
      } else if (status === 'off') {
        fillColor = '#ef4444';
        strokeColor = '#dc2626';
        fillOpacity = 0.55;
        statusText = window.i18n ? window.i18n.t('mapTooltipOff') : '🔴 Відключено за графіком';
      } else if (status === 'maybe') {
        fillColor = '#f59e0b';
        strokeColor = '#d97706';
        fillOpacity = 0.45;
        statusText = window.i18n ? window.i18n.t('mapTooltipMaybe') : '🟠 Можливе відключення (жовта зона)';
      }

      if (isSelected) {
        strokeColor = '#06b6d4';
        fillOpacity = Math.min(fillOpacity + 0.2, 0.75);
      }

      const poly = L.polygon(d.polygon, {
        color: strokeColor,
        weight: isSelected ? 3 : 1.5,
        fillColor: fillColor,
        fillOpacity: fillOpacity,
        className: `district-poly ${isSelected ? 'active-poly' : ''}`
      }).addTo(map);

      // Tooltip при наведенні
      const subPrefix = window.i18n ? window.i18n.t('subgroupPrefix') : 'Підгрупа';
      poly.bindTooltip(`
        <strong>${d.name}</strong><br>
        <span style="color:#38bdf8;">${subPrefix} ${d.subgroup}</span> • ${statusText}
      `, { sticky: true, className: 'map-custom-tooltip' });

      // Клік по району -> вибір підгрупи
      poly.on('click', () => {
        selectDistrictOnMap(d);
      });

      polygonLayers.push(poly);

      // Постійний бейдж з номером черги прямо на карті
      const badgeClass = `map-queue-badge state-${status} ${isSelected ? 'is-selected' : ''}`;
      const labelMarker = L.marker(d.center, {
        icon: L.divIcon({
          className: 'map-queue-label-icon',
          html: `<span class="${badgeClass}">${d.subgroup}</span>`,
          iconSize: [44, 22],
          iconAnchor: [22, 11]
        })
      }).addTo(map);
      labelMarker.on('click', () => {
        selectDistrictOnMap(d);
      });
      polygonLayers.push(labelMarker);
    });
  }

  function selectDistrictOnMap(d) {
    if (window.selectSubgroupExternal) {
      window.selectSubgroupExternal(d.subgroup);
    }

    if (map) {
      map.flyTo(d.center, 13, { duration: 0.8 });
    }

    // Відкрити попап
    const isEmergency = window.systemStatus && window.systemStatus.mode === 'emergency';
    const status = isEmergency ? 'emergency' : getSubgroupCurrentStatus(d.subgroup);
    let statusLabel = window.i18n ? window.i18n.t('mapPopupPowerOn') : '🟢 Світло зараз є';
    if (isEmergency) statusLabel = window.i18n ? window.i18n.t('mapPopupEmergency') : '🚨 Аварійне знеструмлення';
    else if (status === 'off') statusLabel = window.i18n ? window.i18n.t('mapPopupPowerOff') : '⚡ Світло відсутнє';
    else if (status === 'maybe') statusLabel = window.i18n ? window.i18n.t('mapPopupPowerMaybe') : '🟠 Можливе відключення';

    const subPrefix = window.i18n ? window.i18n.t('subgroupPrefix') : 'Підгрупа';
    const popupCity = window.i18n ? window.i18n.t('mapPopupCity') : 'м. Дніпро • ДТЕК Дніпровські електромережі';

    L.popup({ className: 'map-district-popup' })
      .setLatLng(d.center)
      .setContent(`
        <div style="font-family:inherit; min-width:180px;">
          <h4 style="margin:0 0 4px; color:#f8fafc; font-size:14px;">${d.name}</h4>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:6px;">
            <span style="background:rgba(6,182,212,0.2); color:#38bdf8; padding:2px 6px; border-radius:4px; font-weight:700; font-size:12px;">${subPrefix} ${d.subgroup}</span>
            <span style="font-size:12px; font-weight:600;">${statusLabel}</span>
          </div>
          <div style="margin-top:6px; font-size:11px; opacity:0.8;">${popupCity}</div>
        </div>
      `)
      .openOn(map);

    renderDistrictPolygons();
  }

  function renderDistrictPills() {
    const container = document.getElementById('mapDistrictPills');
    if (!container) return;
    container.innerHTML = '';

    const popular = [
      { name: 'Мандрик.', id: 'mandrykivka' },
      { name: 'Перемога', id: 'peremoga_4_5' },
      { name: 'Перемога-6', id: 'peremoga_6' },
      { name: 'Тополя-1', id: 'topolya_1' },
      { name: 'Тополя-2,3', id: 'topolya_2_3' },
      { name: 'Титова', id: 'titova' },
      { name: 'Центр', id: 'centre_yavornytsky' },
      { name: 'Поля', id: 'polya_kirova' },
      { name: 'Робоча', id: 'robocha' },
      { name: 'Слобожан.', id: 'slobozhansky' },
      { name: 'Калинова', id: 'kalynova_kosiora' },
      { name: 'Лівобереж.', id: 'livoberezhny' },
      { name: 'Придніпровськ', id: 'prydniprovsk' },
      { name: 'Покровський', id: 'pokrovsky' },
      { name: 'Червоний Камінь', id: 'chervony_kamin' },
      { name: 'Парус', id: 'parus' },
      { name: 'Сонячний', id: 'sonyachny' }
    ];

    popular.forEach(item => {
      const d = DNIPRO_DISTRICTS.find(x => x.id === item.id);
      if (!d) return;

      const btn = document.createElement('button');
      btn.className = 'map-pill-btn';
      btn.textContent = `${item.name} (${d.subgroup})`;
      btn.addEventListener('click', () => {
        selectDistrictOnMap(d);
      });
      container.appendChild(btn);
    });
  }

  // Публічні методи для взаємодії з app.js
  window.refreshDniproMap = function() {
    if (map) {
      setTimeout(() => {
        map.invalidateSize();
        renderDistrictPolygons();
      }, 100);
    }
  };

  window.flyMapToAddress = function(streetName, group) {
    if (!map) return;

    // Знайти відповідний район
    const lower = (streetName || '').toLowerCase();
    let matched = null;

    if (lower.includes('мандрик')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'mandrykivka');
    else if (lower.includes('героїв') && !lower.includes('крут') && !lower.includes('рятувальник')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'peremoga_4_5');
    else if (lower.includes('бульвар слави') || lower.includes('бул. слави') || lower.includes('б-р слави') || lower.includes('косміч')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'peremoga_4_5');
    else if (lower.includes('перемога') && (lower.includes('6') || lower.includes('півден'))) matched = DNIPRO_DISTRICTS.find(d => d.id === 'peremoga_6');
    else if (lower.includes('перемог')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'peremoga_4_5');
    else if (lower.includes('топол') && (lower.includes('2') || lower.includes('3') || lower.includes('терра'))) matched = DNIPRO_DISTRICTS.find(d => d.id === 'topolya_2_3');
    else if (lower.includes('топол') || lower.includes('паніках')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'topolya_1');
    else if (lower.includes('придніпр') || lower.includes('космонавт') || lower.includes('роторн')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'prydniprovsk');
    else if (lower.includes('покровськ') || lower.includes('комунар') || lower.includes('кондратюк')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'pokrovsky');
    else if (lower.includes('червоний кам') || lower.includes('красный кам') || lower.includes('діївськ')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'chervony_kamin');
    else if (lower.includes('парус') || lower.includes('метробуд') || lower.includes('монітор') || lower.includes('гідропарк')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'parus');
    else if (lower.includes('соняч') || lower.includes('малиновськ')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'sonyachny');
    else if (lower.includes('яворниц') || lower.includes('карла маркса') || lower.includes('короленк') || lower.includes('воскресен') || lower.includes('харківськ') || lower.includes('січеслав')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'centre_yavornytsky');
    else if (lower.includes('поля') || lower.includes('кірова')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'polya_kirova');
    else if (lower.includes('робоч') || lower.includes('криворізьк') || lower.includes('алексєєнко')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'robocha');
    else if (lower.includes('титов') || lower.includes('незалеж') || lower.includes('новокрим') || lower.includes('макаров') || lower.includes('будівельник')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'titova');
    else if (lower.includes('слобожан') || lower.includes('правд') || lower.includes('батум')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'slobozhansky');
    else if (lower.includes('калин')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'kalynova_kosiora');
    else if (lower.includes('березин') || lower.includes('янтар') || lower.includes('клочко') || lower.includes('старочумацьк')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'klochko_berezynka');
    else if (lower.includes('донецьк') || lower.includes('ломів') || lower.includes('фрунзен')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'lomyvsky_kamyansky');
    else if (lower.includes('передов') || lower.includes('амур')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'amur_peredova');
    else if (lower.includes('свобод') || lower.includes('кайдак') || lower.includes('набережна завод')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'kaidaky_svobody');
    else if (lower.includes('північн')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'pivnichny');
    else if (lower.includes('ігрен')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'igren');
    else if (lower.includes('західн')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'zakhidny');
    else if (lower.includes('мирн')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'myrny');
    else if (lower.includes('лівобереж')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'livoberezhny');
    else if (lower.includes('сокіл')) matched = DNIPRO_DISTRICTS.find(d => d.id === 'sokil');
    else {
      matched = DNIPRO_DISTRICTS.find(d => d.subgroup === group) || DNIPRO_DISTRICTS[0];
    }

    if (group && matched && matched.subgroup !== group) {
      const groupMatch = DNIPRO_DISTRICTS.find(d => d.subgroup === group);
      if (groupMatch) matched = groupMatch;
    }

    if (matched) {
      map.flyTo(matched.center, 14, { duration: 1 });

      if (userMarker) map.removeLayer(userMarker);
      userMarker = L.circleMarker(matched.center, {
        radius: 8,
        fillColor: '#38bdf8',
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9
      }).addTo(map);

      userMarker.bindPopup(`
        <strong>${streetName}</strong><br>
        Підгрупа: <strong style="color:#06b6d4;">${group || matched.subgroup}</strong>
      `).openPopup();
    }
  };

  // Авто-ініціалізація після завантаження DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDniproMap);
  } else {
    initDniproMap();
  }
})();
