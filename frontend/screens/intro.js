import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function intro({ navigation }) {
    return (
     <View style={styles.container}>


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
    );
}

const styles = StyleSheet.create({
 
    container: {
        flex: 1,
        backgroundColor: '#F5F7FB',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 30,
    },

    emoji: {
        fontSize: 70,
        marginBottom: 20,
    },

    titulo: {
        fontSize: 38,
        fontWeight: 'bold',
        color: '#222',
    },

    subtitulo: {
        marginTop: 15,
        marginBottom: 60,
        color: '#666',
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
        color: '#FFF',
        fontSize: 17,
        fontWeight: 'bold',
    },

    botaoSecundario: {
        width: '100%',
        paddingVertical: 16,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#5F78E8',
        alignItems: 'center',
    },

    textoBotaoSecundario: {
        color: '#5F78E8',
        fontSize: 17,
        fontWeight: 'bold',
    },
});
