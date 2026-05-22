import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SlidersHorizontal, X, ShoppingBag, Heart } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import styles from './Collections.module.css';

const watchData = [
  // ORIGINAL CLASSICS
  {
    brand: 'Rolex',
    ref: 'm126680-0001',
    name: 'Yacht-Master II',
    family: 'Yacht-Master',
    material: 'Steel',
    isNew: true,
    price: '$18,700',
    image:
      'https://media.rolex.com/image/upload/q_auto/f_auto/c_limit,w_1920/v1773398304/rolexcom/094398bf1f99/watches/hub/new-watches-2026-the-yacht-master-ii-m126680-0001-hub',
  },
  {
    brand: 'Cartier',
    ref: 'WHSA0015',
    name: 'Santos de Cartier',
    family: 'Santos',
    material: 'Steel',
    isNew: false,
    price: '$7,450',
    image:
      'https://www.cartier.com/dw/image/v2/BGTJ_PRD/on/demandware.static/-/Sites-cartier-master/default/dwf355b0ce/images/large/9d755bfb745a598785feb361c9b97e44.png?sw=350&sh=350&sm=fit&sfrm=png',
  },
  {
    brand: 'IWC',
    ref: 'IW324907',
    name: 'Ingenieur',
    family: 'Ingenieur',
    material: 'Steel',
    isNew: true,
    price: '$11,700',
    image:
      'https://cdn1.ethoswatches.com/media/catalog/product/cache/6e5de5bc3d185d8179cdc7258143f41a/i/w/iwc-ingenieur-iw324907-large.jpg',
  },
  {
    brand: 'A. Lange & Söhne',
    ref: '191.028',
    name: 'LANGE 1',
    family: 'Lange 1',
    material: 'White Gold',
    isNew: false,
    price: '$42,500',
    image:
      'https://img.alange-soehne.com/product-tile-xl-5/o-dpr-2/149cf0966b5a87777bfb33e05b1693d85d10a5da.jpg',
  },
  {
    brand: 'Zenith',
    ref: '18.3130',
    name: 'Chronomaster Sport',
    family: 'Chronomaster',
    material: 'Rose Gold',
    isNew: true,
    price: '$38,200',
    image:
      'https://images.zenith-watches.com/asset/187b2e97-759b-4cdc-b1eb-0c48682d65a4/Digital-RGB/1-SOLDAT-2_CHRONOMASTER-Sport_18-3130-3600-01-R951_4x5.png?im=Resize=(400,571),aspect=fill;Crop=(0,0,400,571),gravity=Center',
  },

  // PATEK PHILIPPE
  {
    brand: 'Patek Philippe',
    ref: '5271-12p-010',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'Platinum',
    isNew: false,
    price: '$295,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/5119-51891',
  },
  {
    brand: 'Patek Philippe',
    ref: '5320g-011',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'White Gold',
    isNew: false,
    price: '$94,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202297-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5327g-001',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'White Gold',
    isNew: false,
    price: '$96,500',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202285-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5327r-001',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'Rose Gold',
    isNew: false,
    price: '$96,500',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/7005-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5236p-011',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'Platinum',
    isNew: false,
    price: '$141,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/430986-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5160-500r-001',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'Rose Gold',
    isNew: false,
    price: '$180,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202489-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '6159g-001',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'White Gold',
    isNew: false,
    price: '$310,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/263289-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5270j-001',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'Yellow Gold',
    isNew: false,
    price: '$182,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202335-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5270p-014',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'Platinum',
    isNew: false,
    price: '$218,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202327-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5304-301r-001',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'Rose Gold',
    isNew: false,
    price: '$580,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202313-51891',
  },
  {
    brand: 'Patek Philippe',
    ref: '6104r-001',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'White Gold',
    isNew: false,
    price: '$385,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/5367-51891',
  },
  {
    brand: 'Patek Philippe',
    ref: '5322g-010',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'White Gold',
    isNew: true,
    price: '$104,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/430992-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5322g-001',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'White Gold',
    isNew: true,
    price: '$104,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/430991-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5374-400p-001',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'White Gold',
    isNew: true,
    price: '$850,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/430984-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '4946g-001',
    name: 'Grand Complications',
    family: 'Grand Complications',
    material: 'White Gold',
    isNew: true,
    price: '$58,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/417005-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5164r-001',
    name: 'Aquanaut',
    family: 'Aquanaut',
    material: 'Steel',
    isNew: false,
    price: '$61,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202475-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5168g-001',
    name: 'Aquanaut',
    family: 'Aquanaut',
    material: 'White Gold',
    isNew: false,
    price: '$49,500',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202475-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5168g-010',
    name: 'Aquanaut',
    family: 'Aquanaut',
    material: 'Rose Gold',
    isNew: false,
    price: '$49,500',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202460-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5968a-001',
    name: 'Aquanaut',
    family: 'Aquanaut',
    material: 'Platinum',
    isNew: false,
    price: '$145,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202459-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5968g-001',
    name: 'Aquanaut',
    family: 'Aquanaut',
    material: 'White Gold',
    isNew: false,
    price: '$73,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202154-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5968r-001',
    name: 'Aquanaut',
    family: 'Aquanaut',
    material: 'Rose Gold',
    isNew: false,
    price: '$75,500',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202163-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5167r-001',
    name: 'Aquanaut',
    family: 'Aquanaut',
    material: 'Yellow Gold',
    isNew: false,
    price: '$43,500',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202341-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5267-200a-010',
    name: 'Aquanaut',
    family: 'Aquanaut',
    material: 'Rose Gold',
    isNew: true,
    price: '$22,500',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/201898-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5269r-001',
    name: 'Aquanaut',
    family: 'Aquanaut',
    material: 'White Gold',
    isNew: false,
    price: '$42,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202154-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5268-461g-001',
    name: 'Aquanaut',
    family: 'Aquanaut',
    material: 'Rose Gold',
    isNew: false,
    price: '$62,500',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/201921-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5738-50g-043',
    name: 'Rarer HandCrafts',
    family: 'Rarer HandCrafts',
    material: 'Legendery',
    isNew: false,
    price: 'Price on Request',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/427610-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5738-50g-048',
    name: 'Rarer HandCrafts',
    family: 'Rarer HandCrafts',
    material: 'Legendery',
    isNew: true,
    price: 'Price on Request',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/427612-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5738-50j-010',
    name: 'Rarer HandCrafts',
    family: 'Rarer HandCrafts',
    material: 'Highland',
    isNew: false,
    price: 'Price on Request',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/427592-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5738-50j-012',
    name: 'Rarer HandCrafts',
    family: 'Rarer HandCrafts',
    material: 'Legendery',
    isNew: false,
    price: 'Price on Request',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/427592-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5738-50j-014',
    name: 'Rarer HandCrafts',
    family: 'Rarer HandCrafts',
    material: 'Highland',
    isNew: true,
    price: 'Price on Request',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/427616-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5738-50r-021',
    name: 'Rarer HandCrafts',
    family: 'Rarer HandCrafts',
    material: 'Chinese Festival',
    isNew: false,
    price: 'Price on Request',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/7240-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5738-50r-023',
    name: 'Rarer HandCrafts',
    family: 'Rarer HandCrafts',
    material: 'On the Rocks',
    isNew: false,
    price: 'Price on Request',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/321168-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5738-50r-025',
    name: 'Rarer HandCrafts',
    family: 'Rarer HandCrafts',
    material: 'Legendery',
    isNew: true,
    price: 'Price on Request',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/202220-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5077-210r-001',
    name: 'Cubits',
    family: 'Cubits',
    material: 'White Gold',
    isNew: false,
    price: '$110,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/4808-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5077-213r-001',
    name: 'Cubits',
    family: 'Cubits',
    material: 'Rose Gold',
    isNew: true,
    price: '$112,500',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/427622-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '5177g-057',
    name: 'Cubits',
    family: 'Cubits',
    material: 'Platinum',
    isNew: true,
    price: '$145,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/185659-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '958g-001',
    name: 'Cubits',
    family: 'Cubits',
    material: 'Rose Gold',
    isNew: false,
    price: '$85,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/393568-51892',
  },
  {
    brand: 'Patek Philippe',
    ref: '983j-001',
    name: 'Pocket Watches',
    family: 'Pocket Watches',
    material: 'Yellow Gold',
    isNew: false,
    price: '$48,000',
    image:
      'https://patek-res.cloudinary.com/dfsmedia/0906caea301d42b3b8bd23bd656d1711/309262-51886',
  },

  // OMEGA
  {
    brand: 'Omega',
    ref: '217.30.42.21',
    name: 'SpeedMaster',
    family: 'SpeedMaster',
    material: 'Yellow Gold',
    isNew: false,
    price: '$39,500',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31030425001004-1a8cb8.png?w=420',
  },
  {
    brand: 'Omega',
    ref: '217.30.42.22',
    name: 'Sea Master',
    family: 'Sea Master',
    material: 'White Gold',
    isNew: true,
    price: '$42,000',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-moonwatch-professional-co-axial-master-chronometer-chronograph-42-mm-31060425001002-962548.png?w=420',
  },
  {
    brand: 'Omega',
    ref: '217.30.42.23',
    name: 'De',
    family: 'De',
    material: 'Rose Gold',
    isNew: false,
    price: '$22,500',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-600m-co-axial-master-chronometer-42-mm-21730422101001-9be6ed.png?w=420',
  },
  {
    brand: 'Omega',
    ref: '217.30.42.24',
    name: 'De',
    family: 'De',
    material: 'Yellow Gold',
    isNew: false,
    price: '$24,000',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-600m-co-axial-master-chronometer-42-mm-21730422101002-65b28b.png?w=420',
  },
  {
    brand: 'Omega',
    ref: '217.30.42.25',
    name: 'SpeedMaster',
    family: 'SpeedMaster',
    material: 'On the Rocks',
    isNew: false,
    price: '$12,800',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-diver-300m-co-axial-master-chronometer-43-5-mm-52292442004001-portrait-2-52b5ad.png?im=AspectCrop=(1,1.25)%3BResize,width=540',
  },
  {
    brand: 'Omega',
    ref: '217.30.42.26',
    name: 'Sea Master',
    family: 'Sea Master',
    material: 'Platinum',
    isNew: true,
    price: '$55,000',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-600m-co-axial-master-chronometer-42-mm-21730422101003-aa3c0e.png?w=420',
  },
  {
    brand: 'Omega',
    ref: '217.30.42.27',
    name: 'Constellation',
    family: 'Constellation',
    material: 'Rose Gold',
    isNew: false,
    price: '$34,500',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-600m-co-axial-master-chronometer-42-mm-21732422101004-4b44e6.png?w=420',
  },
  {
    brand: 'Omega',
    ref: '217.30.42.28',
    name: 'Constellation',
    family: 'Constellation',
    material: 'White Gold',
    isNew: false,
    price: '$36,000',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-planet-ocean-600m-co-axial-master-chronometer-42-mm-21730422101003-aa3c0e.png?w=420',
  },
  {
    brand: 'Omega',
    ref: '217.30.42.29',
    name: 'SpeedMaster',
    family: 'SpeedMaster',
    material: 'Black Gold',
    isNew: true,
    price: '$48,000',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-dark-side-of-the-moon-co-axial-master-chronometer-chronograph-44-25_mm-31092445006002-8a5faa.png?w=420',
  },
  {
    brand: 'Omega',
    ref: '217.30.42.30',
    name: 'Sea Master',
    family: 'Sea Master',
    material: 'Platinum',
    isNew: false,
    price: '$49,500',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-41-mm-22032412103001-d8a37b.png?w=420',
  },
  {
    brand: 'Omega',
    ref: '217.30.42.31',
    name: 'Sea Master',
    family: 'Sea Master',
    material: 'Black Gold',
    isNew: true,
    price: '$28,000',
    image:
      'https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-aqua-terra-150m-co-axial-master-chronometer-30-mm-22055302060001-521d20.png?w=420',
  },

  // AUDEMARS PIGUET
  {
    brand: 'Audemars Piguet',
    ref: '26397QS.OO.D002KB.02',
    name: 'Code 11.59',
    family: 'Code 11.59 by Audemars Piguet',
    material: 'White Gold',
    isNew: true,
    price: '$34,500',
    image:
      'https://dynamicmedia.audemarspiguet.com/is/image/audemarspiguet/standup-1050?fmt=avif-alpha&dpr=off',
  },
  {
    brand: 'Audemars Piguet',
    ref: '26397QS.OO.D002KB.03',
    name: 'Code 11.59',
    family: 'Code 11.59 by Audemars Piguet',
    material: 'Highland',
    isNew: false,
    price: '$32,000',
    image:
      'https://dynamicmedia.audemarspiguet.com/is/image/audemarspiguet/standup-1000?fmt=avif-alpha&dpr=off',
  },
  {
    brand: 'Audemars Piguet',
    ref: '26397QS.OO.D002KB.04',
    name: 'Code 11.59',
    family: 'Code 11.59 by Audemars Piguet',
    material: 'Platinum',
    isNew: false,
    price: '$58,000',
    image:
      'https://dynamicmedia.audemarspiguet.com/is/image/audemarspiguet/standup-1348?fmt=avif-alpha&dpr=off',
  },
  {
    brand: 'Audemars Piguet',
    ref: '26397QS.OO.D002KB.05',
    name: 'Code 11.59',
    family: 'Code 11.59 by Audemars Piguet',
    material: 'White Gold',
    isNew: true,
    price: '$44,500',
    image:
      'https://dynamicmedia.audemarspiguet.com/is/image/audemarspiguet/standup-1349?fmt=avif-alpha&dpr=off',
  },
  {
    brand: 'Audemars Piguet',
    ref: '26397QS.OO.D002KB.06',
    name: 'Code 11.59',
    family: 'Code 11.59 by Audemars Piguet',
    material: 'Yellow Gold',
    isNew: true,
    price: '$42,000',
    image:
      'https://dynamicmedia.audemarspiguet.com/is/image/audemarspiguet/standup-1016?fmt=avif-alpha&dpr=off',
  },
  {
    brand: 'Audemars Piguet',
    ref: '26397QS.OO.D002KB.07',
    name: 'Code 11.59',
    family: 'Code 11.59 by Audemars Piguet',
    material: 'Yellow Gold',
    isNew: false,
    price: '$38,500',
    image:
      'https://dynamicmedia.audemarspiguet.com/is/image/audemarspiguet/standup-1330?fmt=avif-alpha&dpr=off',
  },
  {
    brand: 'Audemars Piguet',
    ref: '26397QS.OO.D002KB.08',
    name: 'Code 11.59',
    family: 'Code 11.59 by Audemars Piguet',
    material: 'Yellow Gold',
    isNew: true,
    price: '$38,500',
    image:
      'https://dynamicmedia.audemarspiguet.com/is/image/audemarspiguet/standup-1327?fmt=avif-alpha&dpr=off',
  },
  {
    brand: 'Audemars Piguet',
    ref: '26397QS.OO.D002KB.09',
    name: 'Code 11.59',
    family: 'Code 11.59 by Audemars Piguet',
    material: 'Rose Gold',
    isNew: true,
    price: '$45,000',
    image:
      'https://dynamicmedia.audemarspiguet.com/is/image/audemarspiguet/standup-1272?fmt=avif-alpha&dpr=off',
  },
  {
    brand: 'Audemars Piguet',
    ref: '26397QS.OO.D002KB.10',
    name: 'Code 11.59',
    family: 'Code 11.59 by Audemars Piguet',
    material: 'Rose Gold',
    isNew: false,
    price: '$39,000',
    image:
      'https://dynamicmedia.audemarspiguet.com/is/image/audemarspiguet/standup-1265?fmt=avif-alpha&dpr=off',
  },
  {
    brand: 'Audemars Piguet',
    ref: '26397QS.OO.D002KB.11',
    name: 'Code 11.59',
    family: 'Grand Complications',
    material: 'Rose Gold',
    isNew: false,
    price: '$95,000',
    image:
      'https://dynamicmedia.audemarspiguet.com/is/image/audemarspiguet/standup-1126?fmt=avif-alpha&dpr=off',
  },
];

const Collections = () => {
  const { addToCart, toggleFavorite, favorites } = useShop();
  
  const location = useLocation();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterNew, setFilterNew] = useState(false);
  const [filterBrands, setFilterBrands] = useState(
    location.state?.selectedBrand ? [location.state.selectedBrand] : []
  );
  // Logic: Initializes the brand filter array. If a user navigated here from the Brands page (via the redirect state), it pre-populates the filter with that specific brand automatically.

  const toggleBrand = (brand) => {
    setFilterBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };
  // Function: Handles the checkbox filter menu logic. If a brand is already in the filter array, it removes it. If it isn't, it adds it.

  const filteredWatches = watchData.filter((watch) => {
    if (filterNew && !watch.isNew) return false;
    if (filterBrands.length > 0 && !filterBrands.includes(watch.brand))
      return false;
    return true;
  });
  // Function: Computes the watches to display based on the active filters. Filters out watches if the "New" toggle is on and they aren't new, or if brand filters are active and the watch's brand isn't selected.

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>
          The <span style={{ color: '#ff3366' }}>Collection</span>
        </h1>
      </div>

      <div className={styles.grid}>
        {filteredWatches.length > 0 ? (
          filteredWatches.map((watch, index) => (
            <div key={index} className={styles.card}>
              {watch.isNew && (
                <div className={styles.newBadge}>NEW ARRIVAL</div>
              )}

              <div className={styles.quickActions}>
                <button
                  className={`${styles.actionBtn} ${
                    favorites.find((f) => f.ref === watch.ref)
                      ? styles.activeHeart
                      : ''
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(watch);
                  }}
                  // Function: Triggers the toggleFavorite context function to add or remove this specific watch from the user's wishlist.
                >
                  <Heart
                    size={16}
                    fill={
                      favorites.find((f) => f.ref === watch.ref)
                        ? '#ff3366'
                        : 'none'
                    }
                  />
                </button>
                <button
                  className={styles.actionBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(watch);
                  }}
                  // Function: Triggers the addToCart context function to push this watch into the global shopping cart state.
                >
                  <ShoppingBag size={16} />
                </button>
              </div>

              <div className={styles.imageWrapper}>
                <img
                  src={watch.image}
                  alt={watch.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className={styles.priceOverlay}>{watch.price}</div>
              </div>

              <div className={styles.cardContent}>
                <div className={styles.brandLabel}>{watch.brand}</div>
                <div className={styles.refNumber}>REF. {watch.ref}</div>
                <div className={styles.collectionName}>{watch.name}</div>
                <div className={styles.familyLabel}>
                  Collection: {watch.family}
                </div>
                <div className={styles.materialDescription}>
                  Material: {watch.material}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className={styles.emptyState}>
            No timepieces matching your criteria.
          </div>
        )}
      </div>

      <button
        className={styles.floatingFilter}
        onClick={() => setIsFilterOpen(true)}
      >
        <SlidersHorizontal size={16} />
        <span>FILTERS</span>
      </button>

      <div
        className={`${styles.filterOverlay} ${isFilterOpen ? styles.open : ''}`}
        onClick={() => setIsFilterOpen(false)}
      ></div>

      <div
        className={`${styles.filterSidebar} ${isFilterOpen ? styles.open : ''}`}
      >
        <div className={styles.sidebarHeader}>
          <h2>Filter</h2>
          <button
            className={styles.closeBtn}
            onClick={() => setIsFilterOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        <div className={styles.filterGroup}>
          <h3>Availability</h3>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={filterNew}
              onChange={() => setFilterNew(!filterNew)}
            />
            New Arrivals
          </label>
        </div>

        <div className={styles.filterGroup}>
          <h3>Maison</h3>
          {[
            'Patek Philippe',
            'Audemars Piguet',
            'Rolex',
            'Omega',
            'Cartier',
            'IWC',
            'A. Lange & Söhne',
            'Zenith',
          ].map((brand) => (
            <label key={brand} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={filterBrands.includes(brand)}
                onChange={() => toggleBrand(brand)}
              />
              {brand}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collections;