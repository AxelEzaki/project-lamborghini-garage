import React, { useEffect, useState } from 'react';
import { Button, Image, Text, View } from 'react-native';

import Logo from '../../../assets/logo.png';
import { styles } from './styles';
import { Divider } from '../Divider';
import { CAR_ASSETS_BASE_URL } from '../../constants/car';
import { BuyButton } from '../BuyButton';
import { CarModel } from './props';
import { handleNextItem, handlePreviousItem, loadCarData } from './actions';

export default function CardView() {
    const [ carData, setCarData ] = useState<CarModel | null>(null);

    useEffect(() => {
        (async () => {
            await loadCarData(5, setCarData);
        })();
    }, []);

    const renderLogoBox = () => (
        <View style={ styles.logoContainer }>
            <Image style={ styles.imageLogo } source={ Logo } />
        </View>
    );

    const renderCarDetails = () => (
        <View style={ { alignItems: 'center' } }>
            <Text style={ styles.carBrand }>LAMBORGHINI</Text>
            <Text style={ styles.carName }>{ carData?.carName }</Text>
        </View>
    );

    const renderCarImage = () => (
        <Image style={ styles.carImage } source={ { uri: `${CAR_ASSETS_BASE_URL}${carData?.id}.png` } } resizeMode='contain' />
    )

    const renderPriceControls = () => (
        <View style={ styles.priceLabelContainer }>
            <Button title='<' color={ '#01A6B3' } onPress={ () => { handlePreviousItem(carData, setCarData) } }/>
                <Text style={ styles.priceLabel }> { carData?.price } </Text>
            <Button title='>' color={ '#01A6B3' } onPress={ () => { handleNextItem(carData, setCarData) } }/>
        </View>
    )

    return (
        <View style={styles.imageContainer}>
            { renderLogoBox() }

            <Divider />

            { renderCarDetails() }
            { renderCarImage() }
            
            <Divider />

            <BuyButton />

            { renderPriceControls() }
        </View>
    );
}