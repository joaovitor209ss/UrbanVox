import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Image,
    ScrollView,
    Alert,
    Modal,
    ActivityIndicator,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';


export default function AddPost({ navigation }) {

    const [imagem, setImagem] = useState(null);

    const [tipoProblema, setTipoProblema] = useState('');

    const [endereco, setEndereco] = useState('');

    const [descricao, setDescricao] = useState('');

    const [modalTipos, setModalTipos] = useState(false);

    const [carregandoLocalizacao, setCarregandoLocalizacao] = useState(false);


    const tiposProblema = [
        'Buraco na via',
        'Alagamento',
        'Iluminação pública',
        'Semáforo / sinalização',
        'Lixo / entulho',
        'Problema em árvore',
        'Calçada danificada',
        'Outro',
    ];


    // =========================
    // ESCOLHER FOTO DA GALERIA
    // =========================

    const escolherImagem = async () => {

        const permissao =
            await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissao.granted) {

            Alert.alert(
                'Permissão necessária',
                'Precisamos de acesso à galeria para escolher uma foto.'
            );

            return;
        }


        const resultado =
            await ImagePicker.launchImageLibraryAsync({

                mediaTypes: ImagePicker.MediaTypeOptions.Images,

                allowsEditing: true,

                aspect: [4, 3],

                quality: 0.8,
            });


        if (!resultado.canceled) {

            setImagem(resultado.assets[0].uri);

        }

    };


    // =========================
    // TIRAR FOTO
    // =========================

    const tirarFoto = async () => {

        const permissao =
            await ImagePicker.requestCameraPermissionsAsync();

        if (!permissao.granted) {

            Alert.alert(
                'Permissão necessária',
                'Precisamos de acesso à câmera para tirar uma foto.'
            );

            return;
        }


        const resultado =
            await ImagePicker.launchCameraAsync({

                mediaTypes: ImagePicker.MediaTypeOptions.Images,

                allowsEditing: true,

                aspect: [4, 3],

                quality: 0.8,
            });


        if (!resultado.canceled) {

            setImagem(resultado.assets[0].uri);

        }

    };


    // =========================
    // MENU DA FOTO
    // =========================

    const adicionarFoto = () => {

        Alert.alert(
            'Adicionar foto',
            'Escolha uma opção',

            [
                {
                    text: 'Tirar foto',
                    onPress: tirarFoto,
                },

                {
                    text: 'Escolher da galeria',
                    onPress: escolherImagem,
                },

                {
                    text: 'Cancelar',
                    style: 'cancel',
                },
            ]
        );

    };


    // =========================
    // LOCALIZAÇÃO
    // =========================

    const usarLocalizacao = async () => {

        try {

            setCarregandoLocalizacao(true);


            const permissao =
                await Location.requestForegroundPermissionsAsync();


            if (!permissao.granted) {

                Alert.alert(
                    'Permissão necessária',
                    'Precisamos da sua localização para encontrar seu endereço.'
                );

                setCarregandoLocalizacao(false);

                return;
            }


            const localizacao =
                await Location.getCurrentPositionAsync({});


            const coordenadas = {

                latitude: localizacao.coords.latitude,

                longitude: localizacao.coords.longitude,

            };


            const enderecoEncontrado =
                await Location.reverseGeocodeAsync(coordenadas);


            if (enderecoEncontrado.length > 0) {

                const local = enderecoEncontrado[0];


                const rua = local.street || '';

                const numero = local.name || '';

                const cidade = local.city || '';

                const estado = local.region || '';


                const enderecoCompleto =
                    `${rua}${numero ? ', ' + numero : ''}${cidade ? ' - ' + cidade : ''}${estado ? ' - ' + estado : ''}`;


                setEndereco(enderecoCompleto);

            } else {

                Alert.alert(
                    'Localização',
                    'Não foi possível encontrar o endereço.'
                );

            }

        } catch (error) {

            Alert.alert(
                'Erro',
                'Não foi possível obter sua localização.'
            );

        } finally {

            setCarregandoLocalizacao(false);

        }

    };


    // =========================
    // PUBLICAR
    // =========================

    const publicarOcorrencia = () => {

        if (!imagem) {

            Alert.alert(
                'Foto obrigatória',
                'Adicione uma foto da ocorrência.'
            );

            return;
        }


        if (!tipoProblema) {

            Alert.alert(
                'Tipo de problema',
                'Selecione o tipo de problema.'
            );

            return;
        }


        if (!endereco.trim()) {

            Alert.alert(
                'Localização',
                'Digite o endereço da ocorrência.'
            );

            return;
        }


        if (!descricao.trim()) {

            Alert.alert(
                'Descrição',
                'Descreva o problema encontrado.'
            );

            return;
        }


        // Por enquanto a publicação fica apenas no protótipo.
        // Depois podemos enviar esses dados para o backend.

        Alert.alert(
            'Ocorrência publicada!',
            'Sua ocorrência foi registrada com sucesso.',
            [
                {
                    text: 'OK',
                    onPress: () => navigation.navigate('home'),
                },
            ]
        );

    };


    return (

        <View style={styles.container}>

            {/* =========================
                CABEÇALHO
            ========================= */}

            <View style={styles.cabecalho}>

                <TouchableOpacity
                    style={styles.botaoVoltar}
                    onPress={() => navigation.goBack()}
                >


                </TouchableOpacity>


                <Text style={styles.tituloCabecalho}>
                    Nova ocorrência
                </Text>


                <View style={styles.espacoCabecalho} />

            </View>


            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scroll}
            >


                {/* =========================
                    FOTO
                ========================= */}

                <View style={styles.secao}>

                    <Text style={styles.numero}>
                        1.
                    </Text>

                    <Text style={styles.tituloSecao}>
                        Foto da ocorrência
                    </Text>


                    <TouchableOpacity
                        style={styles.areaFoto}
                        onPress={adicionarFoto}
                        activeOpacity={0.8}
                    >

                        {imagem ? (

                            <Image
                                source={{ uri: imagem }}
                                style={styles.fotoSelecionada}
                            />

                        ) : (

                            <>

                           

                                <Text style={styles.textoFoto}>
                                    Adicionar foto
                                </Text>

                              

                            </>

                        )}

                    </TouchableOpacity>


                    {imagem && (

                        <TouchableOpacity
                            style={styles.trocarFoto}
                            onPress={adicionarFoto}
                        >

                            <Text style={styles.textoTrocarFoto}>
                                Trocar foto
                            </Text>

                        </TouchableOpacity>

                    )}

                </View>


                {/* =========================
                    TIPO
                ========================= */}

                <View style={styles.secao}>

                    <Text style={styles.numero}>
                        2.
                    </Text>

                    <Text style={styles.tituloSecao}>
                        Tipo de problema
                    </Text>


                    <TouchableOpacity
                        style={styles.seletor}
                        onPress={() => setModalTipos(true)}
                    >

                        <Text style={styles.iconeSeletor}>
                            ⚠
                        </Text>

                        <Text
                            style={[
                                styles.textoSeletor,
                                tipoProblema && styles.textoSelecionado,
                            ]}
                        >

                            {tipoProblema ||
                                'Selecione o tipo de problema'}

                        </Text>


                        <Text style={styles.seta}>
                            ▼
                        </Text>

                    </TouchableOpacity>

                </View>


                {/* =========================
                    LOCALIZAÇÃO
                ========================= */}

                <View style={styles.secao}>

                    <Text style={styles.numero}>
                        3.
                    </Text>

                    <Text style={styles.tituloSecao}>
                        Localização
                    </Text>


                    <View style={styles.inputLocalizacao}>

                       

                        <TextInput
                            style={styles.inputEndereco}
                            placeholder="Digite o endereço"
                            placeholderTextColor="#888"
                            value={endereco}
                            onChangeText={setEndereco}
                        />

                    </View>


                    <TouchableOpacity
                        style={styles.botaoLocalizacao}
                        onPress={usarLocalizacao}
                        disabled={carregandoLocalizacao}
                    >

                        {carregandoLocalizacao ? (

                            <ActivityIndicator
                                size="small"
                                color="#5F78E8"
                            />

                        ) : (

                            <>

                                <Text style={styles.iconeGps}>
                                    ◎
                                </Text>

                                <Text style={styles.textoLocalizacao}>
                                    Usar minha localização atual
                                </Text>

                            </>

                        )}

                    </TouchableOpacity>

                </View>


                {/* =========================
                    DESCRIÇÃO
                ========================= */}

                <View style={styles.secao}>

                    <View style={styles.tituloDescricao}>

                        <Text style={styles.numero}>
                            4.
                        </Text>

                        <Text style={styles.tituloSecao}>
                            Descrição
                        </Text>

                    </View>


                    <View style={styles.areaDescricao}>

                        <TextInput
                            style={styles.inputDescricao}
                            placeholder="Descreva o problema..."
                            placeholderTextColor="#888"
                            value={descricao}
                            onChangeText={setDescricao}
                            multiline
                            maxLength={500}
                            textAlignVertical="top"
                        />


                        <Text style={styles.contador}>
                            {descricao.length}/500
                        </Text>

                    </View>

                </View>


                {/* =========================
                    PUBLICAR
                ========================= */}

                <TouchableOpacity
                    style={styles.botaoPublicar}
                    onPress={publicarOcorrencia}
                    activeOpacity={0.8}
                >

                    <Text style={styles.iconePublicar}>
                        ➤
                    </Text>

                    <Text style={styles.textoPublicar}>
                        Publicar ocorrência
                    </Text>

                </TouchableOpacity>


                <View style={styles.espacoFinal} />


            </ScrollView>


            {/* =========================
                MODAL DOS TIPOS
            ========================= */}

            <Modal
                visible={modalTipos}
                transparent
                animationType="fade"
                onRequestClose={() => setModalTipos(false)}
            >

                <TouchableOpacity
                    style={styles.fundoModal}
                    activeOpacity={1}
                    onPress={() => setModalTipos(false)}
                >

                    <View style={styles.modal}>

                        <Text style={styles.tituloModal}>
                            Tipo de problema
                        </Text>


                        {tiposProblema.map((tipo) => (

                            <TouchableOpacity
                                key={tipo}
                                style={styles.opcao}
                                onPress={() => {

                                    setTipoProblema(tipo);

                                    setModalTipos(false);

                                }}
                            >

                                <Text style={styles.textoOpcao}>
                                    {tipo}
                                </Text>

                            </TouchableOpacity>

                        ))}

                    </View>

                </TouchableOpacity>

            </Modal>

        </View>

    );

}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#061A2E',
    },


    /* CABEÇALHO */

    cabecalho: {
        height: 75,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        backgroundColor: '#071E35',
        borderBottomWidth: 1,
        borderBottomColor: '#18334D',
    },


    voltar: {
        fontSize: 42,
        color: '#FFFFFF',
        fontWeight: '300',
        marginTop: -5,
    },


    tituloCabecalho: {
        fontSize: 23,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },


    espacoCabecalho: {
        width: 42,
    },


    /* SCROLL */

    scroll: {
        paddingHorizontal: 15,
        paddingTop: 20,
    },


    /* SEÇÕES */

    secao: {
        backgroundColor: '#102943',
        borderRadius: 15,
        padding: 18,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#1D3A55',
    },


    tituloDescricao: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },


    numero: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginRight: 7,
    },


    tituloSecao: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 12,
    },


    /* FOTO */

    areaFoto: {
        height: 210,
        borderRadius: 13,
        borderWidth: 2,
        borderColor: '#5F78E8',
        backgroundColor: '#172F47',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },


    iconeFoto: {
        fontSize: 45,
        marginBottom: 8,
    },


    textoFoto: {
        color: '#7F91FF',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 6,
    },


    subtextoFoto: {
        color: '#AEB8C7',
        fontSize: 14,
        textAlign: 'center',
        paddingHorizontal: 30,
    },


    fotoSelecionada: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },


    trocarFoto: {
        alignItems: 'center',
        marginTop: 10,
    },


    textoTrocarFoto: {
        color: '#7F91FF',
        fontWeight: 'bold',
    },


    /* TIPO */

    seletor: {
        height: 58,
        borderWidth: 1,
        borderColor: '#40556D',
        borderRadius: 12,
        backgroundColor: '#1B3249',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
    },


    iconeSeletor: {
        fontSize: 22,
        color: '#7F91FF',
        marginRight: 12,
    },


    textoSeletor: {
        flex: 1,
        color: '#AEB8C7',
        fontSize: 15,
    },


    textoSelecionado: {
        color: '#FFFFFF',
        fontWeight: '600',
    },


    seta: {
        color: '#FFFFFF',
        fontSize: 15,
    },


    /* LOCALIZAÇÃO */

    inputLocalizacao: {
        height: 58,
        borderWidth: 1,
        borderColor: '#40556D',
        borderRadius: 12,
        backgroundColor: '#1B3249',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
    },


    iconeLocalizacao: {
        fontSize: 21,
        marginRight: 10,
    },


    inputEndereco: {
        flex: 1,
        fontSize: 15,
        color: '#FFFFFF',
    },


    botaoLocalizacao: {
        height: 52,
        borderWidth: 1,
        borderColor: '#40556D',
        borderRadius: 12,
        backgroundColor: '#172F47',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },


    iconeGps: {
        fontSize: 28,
        color: '#7F91FF',
        marginRight: 10,
    },


    textoLocalizacao: {
        color: '#7F91FF',
        fontSize: 15,
        fontWeight: 'bold',
    },


    /* DESCRIÇÃO */

    areaDescricao: {
        height: 170,
        borderWidth: 1,
        borderColor: '#40556D',
        borderRadius: 12,
        backgroundColor: '#1B3249',
        padding: 12,
    },


    inputDescricao: {
        flex: 1,
        fontSize: 15,
        color: '#FFFFFF',
    },


    contador: {
        textAlign: 'right',
        color: '#8D9BAC',
        fontSize: 12,
    },


    /* PUBLICAR */

    botaoPublicar: {
        height: 60,
        backgroundColor: '#5F78E8',
        borderRadius: 12,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
    },


    iconePublicar: {
        color: '#FFFFFF',
        fontSize: 24,
        marginRight: 10,
    },


    textoPublicar: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: 'bold',
    },


    espacoFinal: {
        height: 30,
    },


    /* MODAL */

    fundoModal: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.65)',
        justifyContent: 'center',
        paddingHorizontal: 25,
    },


    modal: {
        backgroundColor: '#102943',
        borderRadius: 18,
        padding: 20,
        borderWidth: 1,
        borderColor: '#294661',
    },


    tituloModal: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 10,
    },


    opcao: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#29445D',
    },


    textoOpcao: {
        fontSize: 16,
        color: '#FFFFFF',
    },

});