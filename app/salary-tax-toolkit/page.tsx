import type { Metadata } from "next";
import "./toolkit.css";
import SalaryToolkit from "./SalaryToolkit";
export const metadata: Metadata = {
 title:"Israel Salary Calculator 2026 | Net Salary, Income Tax & Pension",
 description:"Estimate Israeli take-home pay, 2026 income tax, National Insurance, health insurance, pension contributions, overtime and hourly wages. Hebrew and English.",
 alternates:{canonical:"/salary-tax-toolkit"},
 openGraph:{type:"website",locale:"he_IL",siteName:"Israel Today",title:"Israel Salary & Tax Toolkit 2026",description:"Israeli gross-to-net salary, income tax, pension and National Insurance calculators."},
 twitter:{card:"summary_large_image",title:"Israel Salary & Tax Toolkit 2026",description:"Calculate estimated take-home pay and payroll deductions in Israel."}
};
export default function SalaryTaxToolkitPage(){
 const schema={"@context":"https://schema.org","@type":"WebApplication",name:"Israel Salary & Tax Toolkit",applicationCategory:"FinanceApplication",operatingSystem:"Any",inLanguage:["he-IL","en"],offers:{"@type":"Offer",price:"0",priceCurrency:"ILS"},url:"https://todayisrael.vercel.app/salary-tax-toolkit"};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><SalaryToolkit/></>;
}
