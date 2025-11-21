import { useEffect, useState } from 'react'
import {ethers} from 'ethers'
import {useForm} from 'react-hook-form'

const {ethereum} = window

export function Balance(){
    const {register, handleSubmit} = useForm();
    const [cuenta, setCuenta] = useState(null);
    const [balance, setBalance] = useState(null);
    const [ok, setOK] = useState(null);
    const [ko, setKO] = useState(null);
    useEffect(() => {
        ethereum && ethereum.request({method:'eth_requestAccounts'}).then(cuenta => {
                                setCuenta(cuenta[0])
                                ethereum.on('accountsChanged', (i) => {
                                    setCuenta(i[0])
                                })
                            })
    },[])
    useEffect(() => {
        if(cuenta){
            const provider = new ethers.BrowserProvider(ethereum)
            provider.getBalance(cuenta).then(balance => {
                console.log("Balance (wei):", balance.toString())
                console.log("Balance (ETH):", ethers.formatEther(balance))  // Convertir a ETH
                setBalance(ethers.formatEther(balance))
            })
        }
    },[cuenta])

    async function  onSubmit(data) {
        setKO(null);
        setOK(null);
        const parametros = {
            from:cuenta,
            to: data.address,
            value: ethers.toBeHex(ethers.parseEther(data.amount))
        }
        console.log(data);
        try{
            const txHash = await ethereum.request({
                method: 'eth_sendTransaction',
                params: [parametros]
            })
            setOK(txHash);
        }catch(error){
            console.log(error);
            setKO('error: ' + error.message);
        }
    }

    if(!ethereum){
        return <div>No hay metamask</div>
    }

    return (       
        <div> 
            <p> cuenta: 
                {
                    cuenta ? cuenta : 'cargando...'
                }
            </p>
            <p> Saldo:
                {
                    balance ? balance : 'cargando...'
                }
            </p>
            <form className='form-inline' onSubmit={handleSubmit(onSubmit)}>
                <div className='form-group mb-3'>
                    <label htmlFor='address'>Address</label>
                    <input defaultValue={'0x38d795295d788bed270667c75f952de3f5c92b3f'} id='address' className='form-control' {...register("address")} />
                </div>
                <div className='form-group mb-3'>
                    <label htmlFor='amount'>Amount</label>
                    <input id='amount' className='form-control' {...register("amount")} />
                </div>
                <button type='submit' className='btn btn-primary mb-3'>Send</button>

            </form>
            {ok && <div className='alert alert-info mt-3'> {ok} </div>}
            {ko && <div className='alert alert-danger mt-3'> {ko} </div>}
        </div>
    )

}