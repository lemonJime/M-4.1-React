import React, { PropsWithChildren, useContext, useState } from "react";

interface CompanyContextInterface {
  companyNameContext: string;
  setCompanyNameContext: (value: string) => void;
}
const CompanyContext = React.createContext<CompanyContextInterface>({
  companyNameContext: "",
  setCompanyNameContext: () => {},
});

export const CompanyProvider: React.FC<PropsWithChildren> = (props) => {
  const { children } = props;
  const [companyName, setCompanyName] = useState<string>("lemoncode");

  return (
    <CompanyContext.Provider
      value={{
        companyNameContext: companyName,
        setCompanyNameContext: setCompanyName,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompany = () => {
  return useContext(CompanyContext);
};
