import React, { useState } from 'react'
import { Alert, Image, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { styles } from '../theme/appTheme';
import { PRIMARY_COLOR } from '../commons/constant'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { ImputComponent } from '../components/ImputComponent'
import { ButtonComponent } from '../components/ButtonComponent'

export const Pantalla2 = () => {

    //hook de navegacion
    const navigation = useNavigation();

    //hook useState
    const [num1, numero1] = useState('');
    const [num2, numero2] = useState('');

    //Logica de la division
    const resultado = () => {
        const a = parseFloat(num1);
        const b = parseFloat(num2);

        if (a == 0 && b == 0) {
            Alert.alert('¡¡¡ Resultado !!!', 'Indeterminado');
        } else if (b == 0) {
            Alert.alert('¡¡¡ Resultado !!!', 'La División no existe');
        } else {
            const resultado = a / b;
            Alert.alert('¡¡¡ Resultado !!!', 'El Resultado es: ' + resultado);
        }
    };


    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={PRIMARY_COLOR} />
            <Image
                style={styles.image2}
                source={{ uri: '/src/components/img/rapido.jpg' }}
            />
            <TouchableOpacity onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Pantalla1' }))}>
                <Text style={styles.textRedirect}>Inicio</Text>
            </TouchableOpacity>
            <View>
                <ImputComponent placeholder='Ingrese el primer numero: ' keyboardType='numeric' onChangeText={numero1} />
                <ImputComponent placeholder='Ingrese el segundo numero : ' keyboardType='numeric' onChangeText={numero2} />
            </View>
            <ButtonComponent texto='Resultado' onPress={resultado} />
        </View>
    )
}

