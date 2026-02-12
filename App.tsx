import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View , Button, FlatList} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Post } from './components/Post';
import { useState } from 'react';
import PostData from './post-dafa.json'

export default function App() {


  const [count,setCount] = useState(0)
  const [showText, setShowText] = useState(false)


  return (
    <SafeAreaView style={{gap: 10, padding: 20 , backgroundColor : "#D3D3D3"}}>

      <Text style= {{fontSize : 30 , fontWeight : 500 , marginBottom : 20, backgroundColor :"#FFFFFF"}}>
        INSHARGRAM
      </Text>
      {/* หัวข้อเเอฟ */}
      <FlatList
      data={PostData}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({item}) => (<Post name={item.name} caption={item.caption} proflie_url={item.proflie_url}/>)}
      contentContainerStyle={{gap : 10}}
      />
      {/* <Text> Count : {count}</Text>
      <Button title='เพิ่ม' onPress={() => {setCount(count + 1)}}/>
      <Button title='Reset' onPress={() => {setCount(0)}}/>
      <Button title='ลบ' onPress={() => {setCount(count - 1)}}/>
      {showText && <Text>My name is Supachai Suksamran</Text>}
      <Button title='เเสดงข้อความ' onPress={() => {setShowText(true)}}/>
      <Button title='ซ่อนข้อความ' onPress={() => {setShowText(false)}}/>
      <Button title='เเสดง/ซ่อน' onPress={() => {setShowText(!showText)}}/> */}
       
   
      
     
    </SafeAreaView>
  );
}

function PostCard(){
  return(
    <View style={{backgroundColor: "pink" , padding:15, borderRadius:10}}>
      <Text style={{fontSize: 24, fontWeight: 700}}> Supachai M</Text>
      <Text>วิชาสร้างเเอฟพลิเคชั่น</Text>
    </View>
  )
}

