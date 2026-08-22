import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ImageBackground } from 'react-native';
export default function intro({ navigation }) {
return (

    <ImageBackground
        source={require('../assets/fundo.png')}
        style={styles.container}
    >

        <View style={styles.conteudo}>

            <Text style={styles.titulo}>Bem-vindo!</Text>

            <Text style={styles.subtitulo}>
                Ajude a identificar problemas urbanos e acompanhe as soluções da sua cidade.
            </Text>

            <TouchableOpacity
                style={styles.botao}
                onPress={() => navigation.navigate('login')}
            >
                <Text style={styles.textoBotao}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botaoSecundario}
                onPress={() => navigation.navigate('Cadastro')}
            >
                <Text style={styles.textoBotaoSecundario}>Cadastre-se</Text>
            </TouchableOpacity>

        </View>

    </ImageBackground>
);
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
    },

    conteudo: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
    },

    titulo: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 15,
    },

    subtitulo: {
        marginTop: 5,
        marginBottom: 55,
        color: '#E1E5EE',
        fontSize: 17,
        textAlign: 'center',
        lineHeight: 25,
    },

    botao: {
        width: '100%',
        backgroundColor: '#5F78E8',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 18,
        elevation: 4,
    },

    textoBotao: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: 'bold',
    },

    botaoSecundario: {
        width: '100%',
        paddingVertical: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#FFFFFF',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
    },

    textoBotaoSecundario: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: 'bold',
    },

});