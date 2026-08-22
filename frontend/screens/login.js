import {useState} from 'react';
import { ImageBackground } from 'react-native';

import {View, Text, TextInput, TouchableOpacity,
    StyleSheet, Alert} from 'react-native';

export default function login({navigation}) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function fazerLogin(){
        try{
            const resposta = await fetch('http://192.168.0.109:3000/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email, senha
                })
            });

            const dados = await resposta.json();

            console.log(dados);

            if(dados.sucesso){
                Alert.alert('Sucesso', 'Login realizado com sucesso');
                navigation.navigate('home');
            }else {
                Alert.alert('Erro', dados.mensagem);
}

        }catch(error){
            Alert.alert('Erro', 'Falha ao fazer login');
            console.log(error);
        }
    }

return (
    <ImageBackground
        source={require('../assets/login.png')}
        style={styles.container}
    >

        <View style={styles.conteudo}>

            <Text style={styles.titulo}>
                Bem-vindo novamente!
            </Text>

            <TextInput
                style={styles.input}
                placeholder="Digite seu email"
                placeholderTextColor="#D0D5E0"
                value={email}
                onChangeText={setEmail}
            />

            <TextInput
                style={styles.input}
                placeholder="Digite sua senha"
                placeholderTextColor="#D0D5E0"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry={true}
            />

            <TouchableOpacity style={styles.esqueceu}>
                <Text style={styles.textoEsqueceu}>
                    Esqueceu a senha?
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={fazerLogin}
            >
                <Text style={styles.buttonText}>
                    Entrar
                </Text>
            </TouchableOpacity>

            <View style={styles.rodape}>

                <Text style={styles.textoRodape}>
                    Ainda não possui conta?
                </Text>

                <TouchableOpacity
                    onPress={() => navigation.navigate('Cadastro')}
                >
                    <Text style={styles.cadastro}>
                        Cadastre-se
                    </Text>
                </TouchableOpacity>

            </View>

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
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
    },

    titulo: {
        fontSize: 32,
        color: '#FFFFFF',
        marginBottom: 50,
        width: '90%',
        fontWeight: 'bold',
        textAlign: 'center',
    },

    input: {
        width: '80%',
        backgroundColor: 'rgba(255, 255, 255, 0.12)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.6)',
        paddingHorizontal: 15,
        paddingVertical: 15,
        marginBottom: 18,
        fontSize: 15,
        color: '#FFFFFF',
        borderRadius: 8,
    },

    esqueceu: {
        width: '80%',
        alignItems: 'flex-end',
        marginBottom: 35,
    },

    textoEsqueceu: {
        fontSize: 12,
        color: '#E1E5EE',
    },

    button: {
        width: '80%',
        backgroundColor: '#5F78E8',
        padding: 16,
        borderRadius: 8,
        elevation: 4,
    },

    buttonText: {
        color: '#FFFFFF',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 16,
    },

    rodape: {
        position: 'absolute',
        bottom: 35,
        flexDirection: 'row',
        alignItems: 'center',
    },

    textoRodape: {
        fontSize: 12,
        color: '#FFFFFF',
    },

    cadastro: {
        fontSize: 12,
        color: '#AEB9FF',
        fontWeight: 'bold',
    },

});