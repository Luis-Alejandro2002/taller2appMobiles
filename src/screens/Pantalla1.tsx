import React from 'react'
import { Image, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { CommonActions, useNavigation } from '@react-navigation/native';
import { styles } from '../theme/appTheme';
import { PRIMARY_COLOR } from '../commons/constant';

export const Pantalla1 = () => {

    //hook de navegacion
    const navigation = useNavigation();

    return (

        <View style={styles.container}>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <Text style={styles.title}>BIENVENIDOS</Text>
            <Image
                style={styles.image}
                source={{ uri: '/src/components/img/rapidos y furiosos.jpg' }}
            />
            <TouchableOpacity onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Pantalla2' }))}>
                <Text style={styles.textRedirect}>INGRESAR</Text>
            </TouchableOpacity>
        </View>
    )
}