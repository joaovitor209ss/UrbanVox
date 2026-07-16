import {useState} from 'react';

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
            }

        }catch(error){
            Alert.alert('Erro', 'Falha ao fazer login');
            console.log(error);
        }
    }

    return (

       <View style={styles.container}>

        <Text style={styles.titulo}>Bem-vindo novamente!</Text>

        <TextInput
            style={styles.input}
            placeholder="Digite seu email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
        />

        <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor="#999"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry={true}
        />

        <TouchableOpacity style={styles.esqueceu}>
            <Text style={styles.textoEsqueceu}>esqueceu a senha?</Text>
        </TouchableOpacity>

        <TouchableOpacity
            style={styles.button}
            onPress={fazerLogin}
        >
            <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <View style={styles.rodape}>
            <Text style={styles.textoRodape}>Ainda não possui conta? </Text>

            <TouchableOpacity
                onPress={() => navigation.navigate('Cadastro')}
            >
                <Text style={styles.cadastro}>cadastre-se</Text>
            </TouchableOpacity>
        </View>

    </View>
    )

}
const styles = StyleSheet.create({
        container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
    },


    titulo: {
        fontSize: 28,
        color: '#222',
        marginTop: 110,
        marginBottom: 70,
        width: '80%',
        fontWeight: '500',
    },

    input: {
        width: '80%',
        borderBottomWidth: 1,
        borderBottomColor: '#bbb',
        paddingVertical: 8,
        marginBottom: 20,
        fontSize: 15,
    },

    esqueceu: {
        width: '80%',
        alignItems: 'flex-end',
        marginBottom: 70,
    },

    textoEsqueceu: {
        fontSize: 11,
        color: '#444',
    },

    button: {
        width: '55%',
        backgroundColor: '#5F78E8',
        padding: 15,
        borderRadius: 6,
    },

    buttonText: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
    },

    rodape: {
        position: 'absolute',
        bottom: 35,
        flexDirection: 'row',
        alignItems: 'center',
    },

    textoRodape: {
        fontSize: 12,
        color: '#444',
    },

    cadastro: {
        fontSize: 12,
        color: '#8E97F7',
    },

    
});