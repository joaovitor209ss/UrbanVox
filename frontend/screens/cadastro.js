import { useState } from 'react';

import{ View, Text, TextInput, TouchableOpacity, 
    StyleSheet, Alert } from 'react-native';

export default function Cadastro({navigation}) {

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');

    async function cadastrarUsuario() {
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
                     navigation.navigate('Cadastro');
        
        Alert.alert('Erro ao cadastrar usuário');
    }
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
    },

    titulo: {
        fontSize: 42,
        marginTop: 120,
        marginBottom: 50,
        color: '#000',
    },

    input: {
        width: '80%',
        borderBottomWidth: 1,
        borderBottomColor: '#bbb',
        marginBottom: 20,
        paddingVertical: 17,
        fontSize: 15,
    },

    botao: {
        width: '80%',
        backgroundColor: '#5F78E8',
        padding: 15,
        borderRadius: 6,
        marginTop: 40,
    },

    textoBotao: {
        color: '#fff',
        textAlign: 'center',
        fontWeight: 'bold',
    },

    ou: {
        marginVertical: 18,
        color: '#555',
    },

    google: {
        width: '80%',
        backgroundColor: '#F2F2F2',
        padding: 15,
        borderRadius: 6,
    },

    textoGoogle: {
        textAlign: 'center',
        color: '#333',
    },
});



return (
    <View style={styles.container}>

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
);

}