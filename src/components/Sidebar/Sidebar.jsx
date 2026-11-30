import React, { useEffect, useState } from "react";
import { AllImages } from "../../utils/images";
import { routePath } from "../../routes/routePath";
import { useNavigate } from "react-router-dom";
const Sidebar = () => {
  const sidebarListData = [
    {
      id: 1,
      name: "Sedebar 1",
      logo: AllImages.userIcon,
      active: true,
      link: routePath.dashboard,
    },
    {
      id: 2,
      name: "Sedebar 2",
      logo: AllImages.userIcon,
      active: false,
      link: routePath.dashboard,
    },
  ];

  const [sidebarList, setSidebarList] = useState([]);
  useEffect(() => {
    setSidebarList(sidebarListData);
  }, []);

  // console.log("sidebarList", sidebarList);
  const navigate = useNavigate();
  const handleClickOnMenu = (item) => {
    // console.log("item", item);

    setSidebarList((prev) =>
      prev.map((ele) =>
        ele.id === item.id
          ? { ...ele, active: true }
          : { ...ele, active: false },
      ),
    );

    navigate(item?.link);
  };
  return (
    <div className="sidebar">
      <ul className="sb-ul">
        {sidebarList?.map((item) => (
          <li
            key={item?.name}
            className={`${item?.active && "active"}`}
            onClick={() => handleClickOnMenu(item)}
          >
            <img src={item?.logo} alt={item?.name} />
            <span>{item?.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
