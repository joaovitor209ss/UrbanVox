import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';

const publicacoes = [
  {
    id: '1',
    usuario: 'João Silva',
    endereco: 'Rua Bento Gonçalves, 242',
    status: 'Em andamento',
    descricao: 'Alagamento na rua após a chuva.',
    curtidas: 15,
    comentarios: 4,
  },
  {
    id: '2',
    usuario: 'Maria Souza',
    endereco: 'Av. Mauá, 150',
    status: 'Pendente',
    descricao: 'Poste inclinado com risco de queda.',
    curtidas: 8,
    comentarios: 2,
  },
  {
    id: '3',
    usuario: 'Pedro Santos',
    endereco: 'Rua Independência, 90',
    status: 'Concluído',
    descricao: 'Buraco na pista foi consertado.',
    curtidas: 21,
    comentarios: 6,
  },
];

export default function Home() {

  const renderItem = ({ item }) => (
    <View style={styles.card}>

      <Text style={styles.nome}>{item.usuario}</Text>
      <Text style={styles.endereco}>{item.endereco}</Text>

      <View style={styles.imagem}>
        <Text style={styles.textoImagem}>
          Imagem da publicação
        </Text>
      </View>

      <View style={styles.linhaInformacoes}>
        <Text>curtidas {item.curtidas}</Text>
        <Text>comentarios {item.comentarios}</Text>
      </View>

      <Text
        style={[
          styles.status,
          item.status === 'Pendente'
            ? styles.pendente
            : item.status === 'Em andamento'
            ? styles.andamento
            : styles.concluido,
        ]}
      >
        {item.status}
      </Text>

      <Text style={styles.descricao}>
        {item.descricao}
      </Text>

      <TextInput
        placeholder="Escreva um comentário..."
        style={styles.comentario}
      />

    </View>
  );

  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Pesquisar..."
        style={styles.pesquisa}
      />

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.textoBotao}>
          + Nova Publicação
        </Text>
      </TouchableOpacity>

      <View style={styles.filtros}>
        <Text style={styles.filtro}>Todos</Text>
        <Text style={styles.filtro}>Pendentes</Text>
        <Text style={styles.filtro}>Em andamento</Text>
        <Text style={styles.filtro}>Concluído</Text>
      </View>

      <FlatList
        data={publicacoes}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 15,
    paddingTop: 20,
  },

  pesquisa: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DDD',
  },

  botao: {
    backgroundColor: '#5F78E8',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },

  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  filtros: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  filtro: {
    fontSize: 13,
    color: '#555',
    fontWeight: '600',
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    elevation: 3,
  },

  nome: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
  },

  endereco: {
    color: '#777',
    marginBottom: 12,
    fontSize: 13,
  },

  imagem: {
    height: 180,
    backgroundColor: '#E5E5E5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  textoImagem: {
    color: '#777',
    fontSize: 15,
  },

  linhaInformacoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  status: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    color: '#FFF',
    fontWeight: 'bold',
    marginBottom: 12,
  },

  pendente: {
    backgroundColor: '#E53935',
  },

  andamento: {
    backgroundColor: '#F9A825',
  },

  concluido: {
    backgroundColor: '#43A047',
  },

  descricao: {
    fontSize: 15,
    color: '#333',
    marginBottom: 15,
  },

  comentario: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FAFAFA',
  },
});