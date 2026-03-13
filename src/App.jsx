
import { useState } from 'react';
import './App.css'


function App() {
  
  const [inputdata, setUserdata] = useState({
     // Contact Information form 1
    Company_Name: "",
    Title: "",
    user_First_Name: "",
    user_Last_Name: "",
    Landline:"",
    E_mail:"",
    Mobile:"",
    Address_PT:"",
    // Contact Information form 2
    Address_1:"",
    Address_2:"",
    Country:"",
    State:"",
    City:"",
    Pin_Code:"",
    Referred_By:"",
    Address_PSC:"",

    // PAN form 1
    Pan_Number:"",
    PAN_CHN:"",
    PAN_file:"",
    // PAN form 2
    salas_volume:"",
    IATA:"",

    // NO Permanent Establishment in India Documents form 
    NPE_Documents:"",

    // Deposit Information
    Deposit_Type:"",
    Deposit_Amount:"",
    Comment:"",

    // Captcha Information
    text_img:"",

  });


  const Setformdata=(e)=>{
    setUserdata({
      ...inputdata,
      [e.target.name]: e.target.value
    });
  }


  const [errormsg, seterrormsg] = useState({});

  function validation(e){
    let newError = {};

    if(!inputdata.Company_Name){
    newError.Company_Name = "Enter your Company Name ";
  }
  if(!inputdata.Title || inputdata.Title === "select"){
    newError.Title = "please select one option";
  }
  if(!inputdata.user_First_Name){
    newError.user_First_Name = "please fill in this field";
  }
  if(!inputdata.user_Last_Name){
    newError.user_Last_Name = "please fill in this field";
  }
  if(!inputdata.Landline){
    newError.Landline = "please fill in this field";
  }
  if(!inputdata.E_mail){
    newError.E_mail = "please fill in this field";
  }
  else if(!inputdata.E_mail.includes("@")){
     newError.E_mail = "please Enter valid Email";
  }
  if(!inputdata.Mobile){
    newError.Mobile = "please fill in this field";
  }
  else if(isNaN(inputdata.Mobile)){
    newError.Mobile = "Mobile Number Must be a number only";
  }
 //error  {
  if(!inputdata.Address_PT || inputdata.Address_PT === "select"){
    newError.Address_PT = "please select one option";
  }
 // error   }
  if(!inputdata.Address_1){
    newError.Address_1 = "please fill in this field";
  }
  if(!inputdata.Address_2){
    newError.Address_2 = "please fill in this field";
  }
  if(!inputdata.Country){
    newError.Country = "please fill in this field";
  }
  if(!inputdata.State){
    newError.State = "please fill in this field";
  }
  if(!inputdata.City){
    newError.City = "please fill in this field";
  }
  if(!inputdata.Pin_Code){
    newError.Pin_Code = "please fill in this field";
  }
  else if(isNaN(inputdata.Pin_Code)){
    newError.Pin_Code = "Pin Code Must be a number only";
  }
  if(!inputdata.Referred_By){
    newError.Referred_By = "please fill in this field";
  }
  if(!inputdata.Pan_Number){
    newError.Pan_Number = "please fill in this field";
  }
  if(!inputdata.PAN_CHN){
    newError.PAN_CHN = "please fill in this field";
  }
  if(!inputdata.salas_volume){
    newError.salas_volume = "please fill in this field";
  }
//error  {
  if(!inputdata.IATA || inputdata.IATA === "select"){
    newError.IATA = "please select one option";
  }
  if(!inputdata.NPE_Documents || inputdata.NPE_Documents === "select"){
    newError.NPE_Documents = "please select one option";
  }
  if(!inputdata.Deposit_Type || inputdata.Deposit_Type === "select"){
    newError.Deposit_Type = "please select one option";
  }
   // error   }
    if(!inputdata.Deposit_Amount){
    newError.Deposit_Amount = "please fill in this field";
  }
    if(!inputdata.Comment){
    newError.Comment = "please fill in this field";
  }
  if(!inputdata.text_img){
    newError.text_img = "please fill in this field";
  }
    


  seterrormsg(newError)
   return Object.keys(newError).length === 0;
  }

  function Handlesub(e){
    e.preventDefault();

    let datavalid = validation();

    if (datavalid){
      console.log(inputdata);
    }
  }


  return (
    <section className='container'>
      <section className='header'>
        <div><span className='bg'>BG</span>travels</div>
        <div className='Cdata'>
          <div>0124-6904810<span>(Air, Hotel, Refund)</span></div>
          <div>0124-6904810<span>(Support & Accounts)</span></div>
          <div>BG.traveling@bgyatra.com<span> (Support & Email)</span></div>
        </div>
      </section>
          <form onSubmit={Handlesub}>
            <div className='CI_container'>
               <h3>Contact Information</h3>
                <section className='CI_form'>
                  {/* Contact Information form 1 */}
                        <section className='CI_form1'>
                              <div className='Linput'>
                                <label className='Ilabel'>Company Name*</label>
                                <div className='errorbox'>
                                  <input type='text' name='Company_Name' onChange={Setformdata} 
                                  placeholder='Enter your Company Name... '/>
                                  {errormsg.Company_Name && <span className='inputerror'>{errormsg.Company_Name}</span>}
                                </div>
                              </div>
                              <div className='Linput'>
                                <label className='Ilabel'>Title*</label>
                                <div className='errorbox'>
                                  <select name='Title' onChange={Setformdata} className='option_inp'>
                                      <option value="select">select</option>
                                      <option value="Mr">Mr</option>
                                      <option value="Mrs">Mrs</option>
                                      <option value="Ms">Ms</option>
                                      <option value="Dr">Dr</option>
                                  </select>
                                  {errormsg.Title && <span className='inputerror'>{errormsg.Title}</span>}
                                </div>
                              </div>
                              <div className='Linput'>
                                <label className='Ilabel'>Contact First Name</label>
                                <div className='errorbox'>
                                <input type='text' name='user_First_Name' onChange={Setformdata} 
                                placeholder='Enter your First Name... '/>
                                 {errormsg.user_First_Name && <span className='inputerror'>{errormsg.user_First_Name}</span>}
                                </div>
                              </div>
                              <div className='Linput'>
                                <label className='Ilabel'>Contact Last Name*</label>
                                <div className='errorbox'>
                                <input type='text' name='user_Last_Name' onChange={Setformdata} 
                                placeholder='Enter your Last Name...'/>
                                 {errormsg.user_Last_Name && <span className='inputerror'>{errormsg.user_Last_Name}</span>}
                                </div>
                              </div>
                              <div className='Linput'>
                                <label className='Ilabel'>Landline</label>
                                <div className='errorbox'>
                                <input type='text' name='Landline' onChange={Setformdata} 
                                placeholder='Landline num...'/>
                                 {errormsg.Landline && <span className='inputerror'>{errormsg.Landline}</span>}
                                </div>
                              </div>
                              <div className='Linput'>
                                <label className='Ilabel'>E-mail ID*</label>
                                <div className='errorbox'>
                                <input type='text' name='E_mail' onChange={Setformdata} 
                                placeholder='Enter your E-mail ID...'/>
                                 {errormsg.E_mail && <span className='inputerror'>{errormsg.E_mail}</span>}
                                </div>
                              </div>
                              <div className='Linput'>
                                <label className='Ilabel'>Mobile*</label>
                                <div className='errorbox'>
                                <input type='text' name='Mobile' onChange={Setformdata} 
                                placeholder='Enter your Mobile num...'/>
                                 {errormsg.Mobile && <span className='inputerror'>{errormsg.Mobile}</span>}
                                </div>
                              </div>
                              <div className='Linput'>
                                <label className='Ilabel'>Address proof Type</label>
                                <div>
                                  <div className='errorbox'>
                                  <select name='Address_PT' onChange={Setformdata} className='option_inp' >
                                    <option value="Select">Select</option>
                                    <option value="VoterCard">VoterCard</option>
                                    <option value="passport">passport</option>
                                    <option value="Electricity Bill">Electricity Bill</option>
                                    <option value="Other">Other</option>
                                  </select>
                                   {errormsg.Address_PT && <span className='inputerror'>{errormsg.Address_PT}</span>}
                                </div>
                                </div>
                              </div>
                      </section>
                      {/* Contact Information form 2 */}
                      <section className='CI_form2'>
                                <div className='Linput'>
                                  <label className='Ilabel'>Address 1</label>
                                  <div className='errorbox'>
                                  <input type='text' name='Address_1' onChange={Setformdata} 
                                  placeholder='Enter your Address_1...'/>
                                   {errormsg.Address_1 && <span className='inputerror'>{errormsg.Address_1}</span>}
                                </div>
                                </div>
                                <div className='Linput'>
                                  <label className='Ilabel'>Address 2</label>
                                  <div className='errorbox'>
                                  <input type='text' name='Address_2' onChange={Setformdata} 
                                  placeholder='Enter your Address_2...'/>
                                   {errormsg.Address_2 && <span className='inputerror'>{errormsg.Address_2}</span>}
                                </div>
                                </div>
                                <div className='Linput'>
                                  <label className='Ilabel'>Country</label>
                                  <div className='errorbox'>
                                  <input type='text' name='Country' onChange={Setformdata} 
                                  placeholder='Enter your Country...'/>
                                   {errormsg.Country && <span className='inputerror'>{errormsg.Country}</span>}
                                </div>
                                </div>
                                <div className='Linput'>
                                  <label className='Ilabel'>State</label>
                                  <div className='errorbox'>
                                  <input type='text' name='State' onChange={Setformdata} 
                                  placeholder='Enter your State...'/>
                                   {errormsg.State && <span className='inputerror'>{errormsg.State}</span>}
                                </div>
                                </div>
                                <div className='Linput'>
                                  <label className='Ilabel'>City</label>
                                  <div className='errorbox'>
                                  <input type='text' name='City' onChange={Setformdata} 
                                  placeholder='Enter your City...'/>
                                   {errormsg.City && <span className='inputerror'>{errormsg.City}</span>}
                                </div>
                                </div>
                                <div className='Linput'>
                                  <label className='Ilabel'>Pin Code</label>
                                  <div className='errorbox'>
                                  <input type='text' name='Pin_Code' onChange={Setformdata} 
                                  placeholder='Enter your Pin Code num...'/>
                                   {errormsg.Pin_Code && <span className='inputerror'>{errormsg.Pin_Code}</span>}
                                </div>
                                </div>
                                <div className='Linput'>
                                  <label className='Ilabel'>Referred By</label>
                                  <div className='errorbox'>
                                  <input type='text' name='Referred_By' onChange={Setformdata} 
                                  placeholder='Enter your Referred ...'/>
                                   {errormsg.Referred_By && <span className='inputerror'>{errormsg.Referred_By}</span>}
                                </div>
                                </div>
                                <div className='Linput'>
                                  <label className='Ilabel'>Address Proof Scan Copy</label>
                                  <input type='file' name='Address_PSC' onChange={Setformdata}/>
                                </div>
                      </section>
                </section>
            </div>
            
           <div className='PAN_container'>
            <h3>PAN CARD Information  </h3>
                  <section className='PANform'>
                    {/* PAN form 1 */}
                        <section>
                        <div className='Linput'>
                          <label className='Ilabel'>PAN Number</label>
                          <div className='errorbox'>
                          <input type='text' name='Pan_Number' onChange={Setformdata} 
                          placeholder='Enter your PAN Number...'/>
                           {errormsg.Pan_Number && <span className='inputerror'>{errormsg.Pan_Number}</span>}
                                </div>
                        </div>
                        <div className='Linput'>
                          <label className='Ilabel'>PAN Card Holder Name</label>
                          <div className='errorbox'>
                          <input type='text' name='PAN_CHN' onChange={Setformdata} 
                          placeholder='Enter your PAN Card Holder Name...'/>
                           {errormsg.PAN_CHN && <span className='inputerror'>{errormsg.PAN_CHN}</span>}
                                </div>
                        </div>
                        <div className='Linput'>
                          <label className='Ilabel'>Upload Pan Card Scan Copy</label>
                          <input className='inputfile' type='file' name='PAN_file' onChange={Setformdata} />
                        </div>
                      </section>

                      {/* PAN form 2 */}
                        <section>
                        <div className='Linput'>
                          <label className='Ilabel'>Monthly Sales Volume</label>
                          <div className='errorbox'>
                          <input type='text' name='salas_volume' onChange={Setformdata} 
                          placeholder='Enter your salas volume...'/>
                           {errormsg.salas_volume && <span className='inputerror'>{errormsg.salas_volume}</span>}
                                </div>
                        </div>
                        <div className='Linput'>
                          <label className='Ilabel'>IATA</label>
                          <div>
                            <div className='errorbox'>
                            <select name='IATA' onChange={Setformdata} className='option_inp' >
                                <option value="Select">Select</option>
                                <option value="Yes">Yes</option>
                                <option value="No">No</option>
                            </select>
                             {errormsg.IATA && <span className='inputerror'>{errormsg.IATA}</span>}
                                </div>
                          </div>
                        </div>
                      </section>
                  </section>
           </div>

           <div>
            <h3>NO Permanent Establishment in India Documents</h3>
            <section>
                    <div className='Linput_NOP'>
                        <label className='Ilabel'>Upload NO Permanent Establishment in India certificate</label>
                        <div>
                          <div className='errorbox'>
                              <select name='NPE_Documents' onChange={Setformdata} className='option_inp' >
                                  <option value="Select">Select</option>
                                  <option value="Yes">Yes</option>
                                  <option value="No">No</option>
                              </select>
                               {errormsg.NPE_Documents && <span className='inputerror'>{errormsg.NPE_Documents}</span>}
                                </div>
                        </div>
                    </div>
            </section>
           </div>

            <div className='DI_container'>
              <h3>Deposit Information</h3>
              <section className='DI_form'>
              {/* Deposit Information form 1 */}
              <section>
                  <div className='Linput'>
                    <label className='Ilabel'>Deposit Type</label>
                    <div>
                      <div className='errorbox'>
                          <select name='Deposit_Type' onChange={Setformdata} className='option_inp'>
                              <option value="Select">Select</option>
                              <option value="Cash">Cash</option>
                              <option value="Cheque">Cheque</option>
                          </select>
                           {errormsg.Deposit_Type && <span className='inputerror'>{errormsg.Deposit_Type}</span>}
                                </div>
                    </div>
                  </div>
                  <div className='Linput'>
                    <label className='Ilabel'>Deposit Amount</label>
                    <div className='errorbox'>
                    <input type='text' name='Deposit_Amount' onChange={Setformdata} 
                    placeholder='Enter your Deposit Amount...'/>
                     {errormsg.Deposit_Amount && <span className='inputerror'>{errormsg.Deposit_Amount}</span>}
                                </div>
                  </div>
                </section>

                <section>
                  <div className='Linput'>
                    <label className='Ilabel'>Comment</label>
                    <div className='errorbox'>
                    <textarea name='Comment' onChange={Setformdata} cols={25} rows={4} 
                    placeholder='Enter your Comment...'/>
                     {errormsg.Comment && <span className='inputerror'>{errormsg.Comment}</span>}
                                </div>
                  </div>
                </section>
            </section>
            </div>

            <div className='Captcha_container'>
              <h3>Captcha Information</h3>
                <section className='Captcha_In_form'>
                    {/* Captcha Information form */}
                    <section className='C_In_form'>
                          <div className='Linput'>
                                <div>
                                  <label className='Ilabel'>Enter Text from Image</label>
                                </div>
                            </div>
                          <div className='Linput'>
                                <label className='Ilabel'>Enter Text from Image</label>
                                <div className='errorbox'>
                                <input type='text' name='text_img' onChange={Setformdata} 
                                placeholder='Enter Text from Image...'/>
                                 {errormsg.text_img && <span className='inputerror'>{errormsg.text_img}</span>}
                                </div>
                            </div>
                    </section>
                </section>
            </div>

                <div className='submit_btn'>
                    <div><input type='radio'/>I have read and accepted the</div>
                    <button type='submit'>Register</button>
                </div>
          </form>
    </section>
   
  );
}

export default App;