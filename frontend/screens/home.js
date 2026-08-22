import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Image,
    Linking,
} from 'react-native';


const publicacoesIniciais = [
    {
        id: '1',
        usuario: 'João Silva',
        endereco: 'Rua Bento Gonçalves, 242',
        status: 'Em andamento',
        descricao: 'Alagamento na rua após a chuva.',
        curtidas: 15,
        comentarios: 4,
        imagem: require('../assets/alagamento.jpeg'),
    },

    {
        id: '2',
        usuario: 'Maria Souza',
        endereco: 'Av. Mauá, 150',
        status: 'Pendente',
        descricao: 'Poste inclinado com risco de queda.',
        curtidas: 8,
        comentarios: 2,
        imagem: require('../assets/poste.jpg'),
    },

    {
        id: '3',
        usuario: 'Pedro Santos',
        endereco: 'Rua Independência, 90',
        status: 'Concluído',
        descricao: 'Buraco na pista',
        curtidas: 21,
        comentarios: 6,
        imagem: require('../assets/buracoo.jpg'),
        
    },
];


export default function Home({ navigation }) {

    const [publicacoes, setPublicacoes] = useState(publicacoesIniciais);

    const [pesquisa, setPesquisa] = useState('');

    const [filtro, setFiltro] = useState('Todos');

    const [curtidas, setCurtidas] = useState({});


    const abrirMapa = (endereco) => {

        const url =
            `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`;

        Linking.openURL(url);

    };


    // CURTIR PUBLICAÇÃO
    const curtir = (id) => {

        setCurtidas((estadoAtual) => {

            const jaCurtiu = estadoAtual[id];

            return {
                ...estadoAtual,
                [id]: !jaCurtiu,
            };

        });

    };


    // FILTROS + PESQUISA
    const publicacoesFiltradas = publicacoes.filter((item) => {

        const correspondePesquisa =
            item.descricao
                .toLowerCase()
                .includes(pesquisa.toLowerCase()) ||

            item.endereco
                .toLowerCase()
                .includes(pesquisa.toLowerCase()) ||

            item.usuario
                .toLowerCase()
                .includes(pesquisa.toLowerCase());


        const correspondeFiltro =
            filtro === 'Todos' ||
            item.status === filtro;


        return correspondePesquisa && correspondeFiltro;

    });


    const renderItem = ({ item }) => {

        const foiCurtida = curtidas[item.id];

        const totalCurtidas =
            item.curtidas + (foiCurtida ? 1 : 0);


        return (

            <View style={styles.card}>

                {/* USUÁRIO */}

                <Text style={styles.nome}>
                    {item.usuario}
                </Text>


                {/* ENDEREÇO */}

                <TouchableOpacity
                    onPress={() => abrirMapa(item.endereco)}
                >

                    <Text style={styles.endereco}>
                        📍 {item.endereco}
                    </Text>

                </TouchableOpacity>


                {/* IMAGEM */}

                {item.imagem ? (

                    <Image
                      source={item.imagem}
                      style={styles.imagem}
                    />

                ) : (

                    <View style={styles.imagem}>

                        <Text style={styles.textoImagem}>
                            Imagem da publicação
                        </Text>

                    </View>

                )}


                {/* STATUS */}

                <Text
                    style={[
                        styles.status,

                        item.status === 'Pendente'
                            ? styles.pendente

                            : item.status === 'Em andamento'
                            ? styles.andamento

                            : styles.concluido
                    ]}
                >
                    {item.status}
                </Text>


                {/* DESCRIÇÃO */}

                <Text style={styles.descricao}>
                    {item.descricao}
                </Text>


                {/* INTERAÇÕES */}

                <View style={styles.linhaInformacoes}>

                    <TouchableOpacity
                        onPress={() => curtir(item.id)}
                    >

                        <Text
                            style={[
                                styles.interacao,

                                foiCurtida && styles.curtidaAtiva
                            ]}
                        >
                            ❤️ {totalCurtidas}
                        </Text>

                    </TouchableOpacity>


                    <TouchableOpacity>

                        <Text style={styles.interacao}>
                            💬 {item.comentarios}
                        </Text>

                    </TouchableOpacity>

                </View>


                {/* COMENTÁRIO */}

                <TextInput
                    placeholder="Escreva um comentário..."
                    placeholderTextColor="#8A9AAC"
                    style={styles.comentario}
                />

            </View>

        );

    };


    return (

        <View style={styles.container}>

            {/* CABEÇALHO */}

            <View style={styles.cabecalho}>

                <Text style={styles.logo}>
                    UrbanVox
                </Text>


                <TouchableOpacity
                    style={styles.configuracoes}
                   
                >

                    <Text style={styles.iconeConfiguracoes}>
                         ☰
                    </Text>

                </TouchableOpacity>

            </View>


            {/* PESQUISA */}

            <TextInput
                placeholder="Pesquisar ocorrências..."
                placeholderTextColor="#AEB7C4"
                value={pesquisa}
                onChangeText={setPesquisa}
                style={styles.pesquisa}
            />


            {/* NOVA PUBLICAÇÃO */}

            <TouchableOpacity
                style={styles.botao}
                onPress={() =>
                    navigation.navigate('addpost')
                }
            >

                <Text style={styles.textoBotao}>
                    + Nova Publicação
                </Text>

            </TouchableOpacity>


            {/* FILTROS */}

            <View style={styles.filtros}>

                {[
                    'Todos',
                    'Pendente',
                    'Em andamento',
                    'Concluído'
                ].map((nomeFiltro) => (

                    <TouchableOpacity
                        key={nomeFiltro}
                        onPress={() =>
                            setFiltro(nomeFiltro)
                        }
                    >

                        <Text
                            style={[
                                styles.filtro,

                                filtro === nomeFiltro &&
                                styles.filtroAtivo
                            ]}
                        >
                            {nomeFiltro}
                        </Text>

                    </TouchableOpacity>

                ))}

            </View>


            {/* FEED */}

            <FlatList

                data={publicacoesFiltradas}

                keyExtractor={(item) => item.id}

                renderItem={renderItem}

                showsVerticalScrollIndicator={false}

                contentContainerStyle={{
                    paddingBottom: 30
                }}

            />

        </View>

    );

}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#061A2F',
        paddingHorizontal: 18,
        paddingTop: 25,
    },


    /* CABEÇALHO */

    cabecalho: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 18,
    },


    logo: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },


    configuracoes: {
        width: 45,
        height: 45,
        borderRadius: 23,
        backgroundColor: '#243B53',
        justifyContent: 'center',
        alignItems: 'center',
    },


    iconeConfiguracoes: {
          fontSize: 28,
          color: '#FFFFFF',
          fontWeight: 'bold',
    },


    /* PESQUISA */

    pesquisa: {
        backgroundColor: '#243B53',
        borderRadius: 14,
        paddingHorizontal: 18,
        paddingVertical: 14,
        marginBottom: 15,

        borderWidth: 1,
        borderColor: '#3B526B',

        fontSize: 15,
        color: '#FFFFFF',
    },


    /* BOTÃO NOVA PUBLICAÇÃO */

    botao: {
        backgroundColor: '#5F78E8',

        paddingVertical: 15,

        borderRadius: 14,

        alignItems: 'center',

        marginBottom: 20,

        elevation: 4,
    },


    textoBotao: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },


    /* FILTROS */

    filtros: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 18,
    },


    filtro: {
        fontSize: 12,
        color: '#AEB7C4',
        fontWeight: '600',
    },


    filtroAtivo: {
        color: '#FFFFFF',
        fontWeight: 'bold',

        borderBottomWidth: 2,
        borderBottomColor: '#5F78E8',

        paddingBottom: 5,
    },


    /* CARD */

    card: {
        backgroundColor: '#172F46',

        borderRadius: 17,

        padding: 16,

        marginBottom: 18,

        borderWidth: 1,
        borderColor: '#29445D',

        elevation: 4,
    },


    nome: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 4,
    },


    endereco: {
        color: '#7F9FFF',
        marginBottom: 14,
        fontSize: 13,
        textDecorationLine: 'underline',
    },


    /* IMAGEM */

    imagem: {
      width: '100%',
      height: 180,
      borderRadius: 13,
      marginBottom: 15,
      resizeMode: 'cover',
    },
    


    textoImagem: {
        color: '#8295A8',
        fontSize: 14,
    },


    /* STATUS */

    status: {
        alignSelf: 'flex-start',

        paddingHorizontal: 12,
        paddingVertical: 6,

        borderRadius: 20,

        color: '#FFFFFF',

        fontWeight: 'bold',

        marginBottom: 12,

        overflow: 'hidden',
    },


    pendente: {
        backgroundColor: '#D83A3A',
    },


    andamento: {
        backgroundColor: '#D89620',
    },


    concluido: {
        backgroundColor: '#32945A',
    },


    /* DESCRIÇÃO */

    descricao: {
        fontSize: 15,

        color: '#E8EDF2',

        marginBottom: 15,

        lineHeight: 21,
    },


    /* CURTIDAS / COMENTÁRIOS */

    linhaInformacoes: {
        flexDirection: 'row',

        gap: 25,

        marginBottom: 15,
    },


    interacao: {
        fontSize: 14,

        color: '#AEB7C4',

        fontWeight: '600',
    },


    curtidaAtiva: {
        color: '#FF5C5C',
    },


    /* COMENTÁRIO */

    comentario: {
        borderWidth: 1,

        borderColor: '#3B526B',

        borderRadius: 11,

        paddingHorizontal: 13,

        paddingVertical: 11,

        backgroundColor: '#243B53',

        color: '#FFFFFF',
    },

});