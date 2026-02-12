import { Text, View, Image } from "react-native";
import { useState } from "react";
import { FontAwesome6 } from "@expo/vector-icons";

type PostProps = {
    name: String,
    caption: String,
    proflie_url: String
}

export function Post({ name, caption, proflie_url}: PostProps) {


    const [like, seLike] = useState(0)
    const [command, setCommand] = useState(0)
     const [paper, setPaper] = useState(0)
    return (
        <View style={{ backgroundColor: "#ffffff", padding: 15, borderRadius: 10 }}>
            <View style={{flexDirection : 'row'}}>

                <Image source={{ uri: `${proflie_url}` }} style={{ width: 40, height: 40, borderRadius: 20 }} />
                <Text style={{ fontSize: 18, fontWeight: 700, color: "black"   }}>{name}</Text>
            </View>
            <Text>{caption}</Text>
            <View style={{flexDirection : 'row'}}>

                <Image source={{ uri: `${proflie_url}` }} style={{ width:300, height: 370, marginLeft:22}} />
                
            </View>
            
          <View style={{flexDirection: "row" , alignItems: "center" , gap : 3}}>
           
            <Text onPress={() => { seLike(like + 1) }}>like <FontAwesome6 name="heart" size="16" color="blue" /></Text>
             <Text>{like} </Text>

             
            <Text onPress={() => { setCommand(command + 1) }}> <FontAwesome6 name="comment" size="16" color="blue" /></Text>
            <Text>{command} </Text>

               <Text onPress={() => { setPaper(paper + 1) }}> <FontAwesome6 name="paper-plane" size="16" color="blue" /></Text>
            <Text>{paper} </Text>
            

          </View>
        </View>
    )
} 