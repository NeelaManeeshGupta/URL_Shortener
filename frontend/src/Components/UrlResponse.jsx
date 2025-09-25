import { Text } from '@mantine/core';
import Service from '../utils/http'
import { QRCodeSVG } from 'qrcode.react';
import { TextInput } from '@mantine/core';
import { IconCopy } from '@tabler/icons-react';
const obj = new Service();


export default function UrlResponse(props) {
   const surl = obj.getBaseURL() + '/api/s/' + props?.response?.shortCode;
   return (
       <div>
           <Text color="blue"> {surl} </Text>
           <QRCodeSVG imageSettings={{
                     excavate: true,
                     src: '/HomeBackground.png',
                     height: 20,
                     width: 20
                 }} value={surl} size={200} >
                   <Image src={'/HomeBackground.png'} />
 </QRCodeSVG>
             <TextInput value={surl} rightSection={<IconCopy
           onClick={()=>{
               console.log("clicked");
               Clipboard.copy(surl)
           }}
           />}
/>    
       </div>
   )
}
