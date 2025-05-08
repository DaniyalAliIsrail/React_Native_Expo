

// import { ThemedText } from "@/components/ThemedText";
// import { ThemedView } from "@/components/ThemedView";
// import { useState, useEffect } from "react";
// import * as Crypto from 'expo-crypto';
// import { ActivityIndicator, FlatList, Image, StyleSheet, View } from "react-native";
// import Entypo from '@expo/vector-icons/Entypo';
// import * as ImagePicker from 'expo-image-picker';
// import { collection, addDoc, getDocs, deleteDoc, doc, terminate } from "firebase/firestore";
// import { db } from "@/firebase";

// export default function ImageGallery() {
//     const imgArr = [
//         "https://images.unsplash.com/photo-1596742578443-7682ef5251cd?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9iaWxlJTIwYXBwc3xlbnwwfHwwfHx8MA%3D%3D",
//         "https://images.unsplash.com/photo-1704018453307-d563498b585b?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bW9iaWxlJTIwYXBwc3xlbnwwfHwwfHx8MA%3D%3D",
//         "https://images.unsplash.com/photo-1605787020600-b9ebd5df1d07?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bW9iaWxlJTIwYXBwc3xlbnwwfHwwfHx8MA%3D%3D",
//         "https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1vYmlsZSUyMGFwcHN8ZW58MHx8MHx8fDA%3D",
//         "https://images.unsplash.com/photo-1593789198788-8b21805d5fdb?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1vYmlsZSUyMGFwcHN8ZW58MHx8MHx8fDA%3D",
//         "https://images.unsplash.com/photo-1533022139390-e31c488d69e2?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1vYmlsZSUyMGFwcHN8ZW58MHx8MHx8fDA%3D",
//     ]
//     type ImageItem = { id: string; url: string };
//     const [image, setImage] = useState<ImageItem[]>([])
//     const [loading, setLoading] = useState(false)

//     const uploadImageToCloudinary = async (obj: any) => {
//         const cloudName = "dih6gzzhk";
//         const apiKey = "553388149965484";
//         const apiSecret = "0umYW6KOYp9ZO4_1ZteptavElNY";
//         const timestamp = Math.floor(Date.now() / 1000);

//         async function generateSignature(timestamp: any, apiSecret: any) {
//             const signatureString = `timestamp=${timestamp}${apiSecret}`;
//             const digest = await Crypto.digestStringAsync(
//                 Crypto.CryptoDigestAlgorithm.SHA256,
//                 signatureString
//             );
//             return digest;
//         }

//         const signature = generateSignature(timestamp, apiSecret);
//         const formData = new FormData();
//         formData.append("file", {
//             uri: obj.uri,
//             name: obj.fileName,
//             type: obj.mimeType,
//         } as any);
//         formData.append("api_key", apiKey);
//         formData.append("timestamp", timestamp.toString());
//         formData.append("signature", await signature);

//         const response = await fetch(
//             `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
//             {
//                 method: "POST",
//                 body: formData,
//             }
//         );
//         const data = await response.json();
//         if (response.ok) {
//             return data.secure_url;
//         } else {
//             console.log("error=>", data.error.message);
//             return data.error.message;
//         }
//     };

//     const deleteImageUrl = async (id: string) => {
//         try {
//             await deleteDoc(doc(db, "images", id));
//             console.log(`Deleted image with ID: ${id}`);
//         } catch (e) {
//             console.error("Error deleting document: ", e);
//         }
//     };
//     const handledeleteImage = async (item: ImageItem) => {
//         await deleteImageUrl(item.id);
//         const updatedImages = image.filter((img) => img.id !== item.id);
//         setImage(updatedImages);
//     }
//     const pickImage = async () => {
//         let result = await ImagePicker.launchImageLibraryAsync({
//             mediaTypes: ['images'],
//             allowsEditing: true,
//             aspect: [4, 3],
//             quality: 1,
//         });

//         if (!result.canceled) {
//             const link = await uploadImageToCloudinary(result.assets[0])
//             await saveImageUrlToFirebase(link);
//             setImage([link, ...image])
//         }
//     }

//     const pickImageFromCamera = async () => {
//         const permission = await ImagePicker.requestCameraPermissionsAsync();
//         if (permission.granted) {
//             let result = await ImagePicker.launchCameraAsync({
//                 mediaTypes: ['images'],
//                 allowsEditing: true,
//                 aspect: [4, 3],
//                 quality: 1,
//             });

//             if (!result.canceled) {
//                 const link = await uploadImageToCloudinary(result.assets[0])
//                 await saveImageUrlToFirebase(link);
//                 setImage([link, ...image])
//             }
//         }
//     }

//     const saveImageUrlToFirebase = async (url: string) => {
//         try {
//             const docRef = await addDoc(collection(db, "images"), {
//                 imageUrl: url,
//                 createdAt: new Date()
//             });
//             return docRef.id;

//         } catch (error) {
//             console.error("Error saving image URL to Firebase:", error);
//         }
       
//     };




//     const fetchImages = async () => {
//         setLoading(true); // Start loading
//         try {
//             const querySnapshot = await getDocs(collection(db, "images"));
//             const urls: { id: string, url: string }[] = []
//             querySnapshot.forEach((doc) => {
//                 const data = doc.data();
//                 console.log("data=>", data);
//                 if (data.imageUrl) {
//                     urls.push({ id: doc.id, url: data.imageUrl });
//                 }
//             });
//             setImage(urls)
//         } catch (error) {
//             console.error("Error fetching images:", error);
//         } finally {
//             setLoading(false); // End loading
//         }
//     }

//     useEffect(() => {
//         fetchImages();
//     }, []);

//     return (
//         <ThemedView style={{ flex: 1 }}>
//             <ThemedView style={styles.iconContainer}>
//                 <Entypo
//                     style={styles.icon}
//                     onPress={pickImage}
//                     name="image-inverted" size={24} color="black" />
//                 <Entypo
//                     style={styles.icon}
//                     onPress={pickImageFromCamera}
//                     name="camera" size={24} color="black" />
//             </ThemedView>

//             {loading ? (
//                 <View style={styles.loader}>
//                     <ActivityIndicator size="large" color="#0000ff" />
//                 </View>
//             ) : (
//                 <FlatList
//                     data={image}
//                     keyExtractor={item => item.id}
//                     renderItem={({ item }) => (
//                         <>
//                             <Image
//                                 source={{ uri: item.url }}
//                                 style={{ height: 200, marginVertical: 10 }}
//                             />
//                             <View style={styles.delicon}>
//                                 <Entypo
//                                     onPress={() => handledeleteImage(item)}
//                                     style={styles.icondel}
//                                     name="trash" size={24} color="black" />
//                             </View>

//                         </>
//                     )}
//                 />
//             )}
//         </ThemedView>
//     );
// }

// const styles = StyleSheet.create({
//     iconContainer: {
//         flexDirection: "column",
//         padding: 20,
//         backgroundColor: "transparent",
//         position: "absolute",
//         zIndex: 100,
//         right: 10,
//         top: 30,
//         gap: 16
//     },
//     icon: {
//         backgroundColor: "#e4eaef",
//         padding: 12,
//         borderRadius: 125
//     },
//     loader: {
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//     },
//     delicon: {
//         flexDirection: "column",
//         backgroundColor: "transparent",
//         position: "absolute",
//         zIndex: 100,
//         right: 70,
//         bottom: 10,
//         gap: 16,
//         width: 50,
//         alignItems: "center"
//     },
//     icondel: {
//         backgroundColor: "#e4eaef",
//         padding: 4,
//         borderRadius: 125
//     },
// });
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import { useState, useEffect } from "react";
import * as Crypto from 'expo-crypto';
import { ActivityIndicator, FlatList, Image, StyleSheet, View, Modal, Text } from "react-native";
import Entypo from '@expo/vector-icons/Entypo';
import * as ImagePicker from 'expo-image-picker';
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/firebase";

export default function ImageGallery() {
    type ImageItem = { id: string; url: string };
    const [image, setImage] = useState<ImageItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);

    const uploadImageToCloudinary = async (obj: any) => {
        const cloudName = "dih6gzzhk";
        const apiKey = "553388149965484";
        const apiSecret = "0umYW6KOYp9ZO4_1ZteptavElNY";
        const timestamp = Math.floor(Date.now() / 1000);

        const generateSignature = async (timestamp: any, apiSecret: any) => {
            const signatureString = `timestamp=${timestamp}${apiSecret}`;
            const digest = await Crypto.digestStringAsync(
                Crypto.CryptoDigestAlgorithm.SHA256,
                signatureString
            );
            return digest;
        };

        const signature = await generateSignature(timestamp, apiSecret);
        const formData = new FormData();
        formData.append("file", {
            uri: obj.uri,
            name: obj.fileName,
            type: obj.mimeType,
        } as any);
        formData.append("api_key", apiKey);
        formData.append("timestamp", timestamp.toString());
        formData.append("signature", signature);

        const response = await fetch(
            `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
            {
                method: "POST",
                body: formData,
            }
        );
        const data = await response.json();
        if (response.ok) {
            return data.secure_url;
        } else {
            console.log("error=>", data.error.message);
            return data.error.message;
        }
    };

    const deleteImageUrl = async (id: string) => {
        try {
            await deleteDoc(doc(db, "images", id));
            console.log(`Deleted image with ID: ${id}`);
        } catch (e) {
            console.error("Error deleting document: ", e);
        }
    };

    const confirmDeleteImage = async () => {
        if (selectedImage) {
            await deleteImageUrl(selectedImage.id);
            const updatedImages = image.filter((img) => img.id !== selectedImage.id);
            setImage(updatedImages);
            setShowModal(false);
            setSelectedImage(null);
        }
    };

    const openDeleteModal = (item: ImageItem) => {
        setSelectedImage(item);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedImage(null);
    };

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            const link = await uploadImageToCloudinary(result.assets[0]);
            const id = await saveImageUrlToFirebase(link);
            setImage([{ id, url: link }, ...image]);
        }
    };

    const pickImageFromCamera = async () => {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (permission.granted) {
            let result = await ImagePicker.launchCameraAsync({
                mediaTypes: ['images'],
                allowsEditing: true,
                aspect: [4, 3],
                quality: 1,
            });

            if (!result.canceled) {
                const link = await uploadImageToCloudinary(result.assets[0]);
                const id = await saveImageUrlToFirebase(link);
                setImage([{ id, url: link }, ...image]);
            }
        }
    };

    const saveImageUrlToFirebase = async (url: string) => {
        try {
            const docRef = await addDoc(collection(db, "images"), {
                imageUrl: url,
                createdAt: new Date()
            });
            return docRef.id;
        } catch (error) {
            console.error("Error saving image URL to Firebase:", error);
        }
    };

    const fetchImages = async () => {
        setLoading(true);
        try {
            const querySnapshot = await getDocs(collection(db, "images"));
            const urls: { id: string, url: string }[] = [];
            querySnapshot.forEach((doc) => {
                const data = doc.data();
                if (data.imageUrl) {
                    urls.push({ id: doc.id, url: data.imageUrl });
                }
            });
            setImage(urls);
        } catch (error) {
            console.error("Error fetching images:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchImages();
    }, []);

    return (
        <ThemedView style={{ flex: 1 }}>
            <ThemedView style={styles.iconContainer}>
                <Entypo
                    style={styles.icon}
                    onPress={pickImage}
                    name="image-inverted"
                    size={24}
                    color="black"
                />
                <Entypo
                    style={styles.icon}
                    onPress={pickImageFromCamera}
                    name="camera"
                    size={24}
                    color="black"
                />
            </ThemedView>

            {loading ? (
                <View style={styles.loader}>
                    <ActivityIndicator size="large" color="#0000ff" />
                </View>
            ) : (
                <FlatList
                    data={image}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <>
                            <Image
                                source={{ uri: item.url }}
                                style={{ height: 200, marginVertical: 10 }}
                            />
                            <View style={styles.delicon}>
                                <Entypo
                                    onPress={() => openDeleteModal(item)}
                                    style={styles.icondel}
                                    name="trash"
                                    size={24}
                                    color="black"
                                />
                            </View>
                        </>
                    )}
                />
            )}

            {/* Delete Confirmation Modal */}
            <Modal visible={showModal} transparent animationType="fade">
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalText}>Are you sure you want to delete this image?</Text>
                        <View style={styles.modalButtons}>
                            <Entypo.Button
                                name="cross"
                                backgroundColor="#ccc"
                                onPress={closeModal}
                            >
                                Cancel
                            </Entypo.Button>
                            <Entypo.Button
                                name="check"
                                backgroundColor="red"
                                onPress={confirmDeleteImage}
                            >
                                Delete
                            </Entypo.Button>
                        </View>
                    </View>
                </View>
            </Modal>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    iconContainer: {
        flexDirection: "column",
        padding: 20,
        backgroundColor: "transparent",
        position: "absolute",
        zIndex: 100,
        right: 10,
        top: 30,
        gap: 16
    },
    icon: {
        backgroundColor: "#e4eaef",
        padding: 12,
        borderRadius: 125
    },
    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    delicon: {
        flexDirection: "column",
        backgroundColor: "transparent",
        position: "absolute",
        zIndex: 100,
        right: 70,
        bottom: 10,
        gap: 16,
        width: 50,
        alignItems: "center"
    },
    icondel: {
        backgroundColor: "#e4eaef",
        padding: 4,
        borderRadius: 125
    },
    modalContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 200,
    },
    modalContent: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        width: '80%',
        alignItems: 'center',
    },
    modalText: {
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        gap: 10,
    },
});
