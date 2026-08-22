import { useState } from 'react';
import { ImageBackground } from 'react-native';
import{ View, Text, TextInput, TouchableOpacity, 
    StyleSheet, Alert } from 'react-native';

export default function Cadastro({navigation}) {

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function cadastrarUsuario() {
          if (!nome || !email || !senha) {
        Alert.alert('Preencha todos os campos');
        return;
    }
          if (!email.includes('@')) {
        Alert.alert('Digite um email válido');
        return;
    }
          if (senha.length < 6) {
        Alert.alert('A senha deve ter pelo menos 6 caracteres!');
        return;
    }

    try {
        const resposta =
            await fetch('http://192.168.0.109:3000/usuarios', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nome, email, senha }),
            });

        const dados = await resposta.json();

        Alert.alert(dados.mensagem);

        if (dados.mensagem === 'Usuário cadastrado com sucesso') {
            setNome('');
            setEmail('');
            setSenha('');

            navigation.navigate('login');
        }

    } catch (erro) {
        Alert.alert('Erro ao cadastrar usuário');
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
    },

    conteudo: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        paddingTop: 110,
    },

    titulo: {
        fontSize: 38,
        fontWeight: 'bold',
        marginTop: 80,
        marginBottom: 45,
        color: '#FFFFFF',
    },

    input: {
        width: '80%',
        backgroundColor: 'rgba(255, 255, 255, 0.12)',
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.6)',
        marginBottom: 18,
        paddingHorizontal: 15,
        paddingVertical: 15,
        borderRadius: 8,
        fontSize: 15,
        color: '#FFFFFF',
    },

    botao: {
        width: '80%',
        backgroundColor: '#5F78E8',
        padding: 16,
        borderRadius: 8,
        marginTop: 25,
        elevation: 4,
    },

    textoBotao: {
        color: '#FFFFFF',
        textAlign: 'center',
        fontWeight: 'bold',
        fontSize: 16,
    },

    ou: {
        marginVertical: 18,
        color: '#FFFFFF',
        fontSize: 14,
    },

    google: {
        width: '80%',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 8,
        elevation: 3,
    },

    textoGoogle: {
        textAlign: 'center',
        color: '#222222',
        fontWeight: '600',
        fontSize: 15,
    },
});

return (
    <ImageBackground
        source={require('../assets/fundo.png')}
        style={styles.container}
    >

        <View style={styles.conteudo}>

            <Text style={styles.titulo}>Cadastre-se</Text>

            <TextInput
                style={styles.input}
                placeholder="Digite seu nome"
                placeholderTextColor="#999"
                value={nome}
                onChangeText={setNome}
            />

            <TextInput
                style={styles.input}
                placeholder="Digite seu email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
            />

            <TextInput
                style={styles.input}
                placeholder="Digite sua senha"
                placeholderTextColor="#999"
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
            />

            <TouchableOpacity
                style={styles.botao}
                onPress={() => {
                    cadastrarUsuario();
                }}
            >
                <Text style={styles.textoBotao}>Cadastrar</Text>
            </TouchableOpacity>

            <Text style={styles.ou}>ou</Text>

            <TouchableOpacity style={styles.google}>
                <Text style={styles.textoGoogle}>
                    G Entrar com o google
                </Text>
            </TouchableOpacity>

        </View>

    </ImageBackground>
);
}