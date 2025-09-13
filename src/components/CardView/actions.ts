import { fetchGetCarData } from "../../apis/getCars"
import { CarModel } from "./props"

//fazer solicitações para API
export const loadCarData = async (id: number, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>
) => {
    const response = await fetchGetCarData(id);

    try{
        if(response){
            setCarData(response);
        }
    } catch (error) {
        console.error("Erro ao buscar carro: ", error)
        setCarData(null);
    }
}
export const handlePreviousItem = async (carData: CarModel | null, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
    let response = null;

    try{
        if(carData && carData?.id > 1){
            response = await fetchGetCarData(carData?.id - 1);
        }

        if(response){
            setCarData(response);
        }
    } catch (error){
        console.error("Erro ao chamar API: ", error)
    }
}
export const handleNextItem = async (carData: CarModel | null, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
    let response = null;

    try{
        if(carData && carData?.id < 10){
            response = await fetchGetCarData(carData?.id + 1);
        }

        if(response){
            setCarData(response);
        }
    } catch (error){
        console.error("Erro ao chamar API: ", error)
    }
}