import { Accordion, AccordionItem } from "@heroui/accordion";
import { Fragment, useMemo, useState } from "react";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import {
  CollapseIconOff,
  CollapseIconOn,
  DashboardIcon,
} from "../../assets/icons";

import { useLocation, useNavigate } from "react-router";
import { useAppSelector } from "../../app/hooks";
import Logo from "../../assets/smallLogo.png";

const Sidemenu = ({
  collapsed,
  setCollapsed,
  isMobile,
}: {
  collapsed: boolean;
  setCollapsed: (val: boolean) => void;
  isMobile?: boolean;
}) => {
  const [hovered, setHovered] = useState(false);
  const isExpanded = !collapsed || isMobile || hovered;
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const decodedPath = decodeURIComponent(pathname);
  const routesData = useAppSelector((state) => state.sidemenu.doctypes);

  const isActive = (path: string) => {
    const base = import.meta.env.DEV ? "" : import.meta.env.VITE_BASE_URL || "";
    const cleanPath = decodedPath.replace(base, "");
    return (
      cleanPath.includes(`/doctype/${path}`) || cleanPath.startsWith("/" + path)
    );
  };

  const itemClasses = useMemo(
    () => ({
      base: "py-0 w-full",
      title: "font-semibold text-slate-600 dark:text-slate-300",
      trigger:
        "px-3 py-2 rounded-lg h-11 flex items-center cursor-pointer transition-all duration-300",
      indicator: "text-primary",
      content: "text-small pl-3 space-y-1",
    }),
    [collapsed]
  );

  const childRoutes = new Set<string>();
  routesData.forEach((route: any) => {
    if (route.is_parent && Array.isArray(route.children)) {
      route.children.forEach((child: any) => {
        childRoutes.add(child.route_label || child.name);
      });
    }
  });

  const getButtonClasses = (active: boolean) => `
    group flex items-center gap-3 text-base font-medium
    px-3 transition-all duration-200
    ${
      active
        ? "bg-gradient-to-r from-primary to-primary/70 text-white shadow-lg"
        : "text-slate-600 dark:text-slate-300 hover:bg-primary/10"
    }
    ${isExpanded ? "justify-start" : "justify-center"}
  `;

  return (
    <Card
      radius="none"
      shadow="sm"
      className={`h-screen transition-all duration-300 z-20 backdrop-blur-md
        ${isExpanded || isMobile ? "w-64" : "w-16"}
        ${collapsed && !isMobile ? "absolute hover:z-30" : "relative"}
      `}
      onMouseEnter={() => collapsed && setHovered(true)}
      onMouseLeave={() => collapsed && setHovered(false)}
    >
      {/* Header */}
      <CardHeader className="flex items-center justify-between pb-0 pr-2 pl-3 pt-5">
        <div className="flex items-center gap-2">
          <Image width={40} src={Logo} alt="Logo" />
          <span
            className={`text-lg font-bold transition-all duration-200 ${
              isExpanded ? "opacity-100" : "opacity-0 w-0"
            }`}
          >
            MINI ERP
          </span>
        </div>
        <div className={`${isExpanded ? "opacity-100" : "opacity-0 w-0"}`}>
          <Button
            isIconOnly
            variant="light"
            onPress={() => {
              localStorage.setItem("menuCollapsed", String(!collapsed));
              setCollapsed(!collapsed);
            }}
            className="hidden lg:flex"
          >
            {!collapsed ? <CollapseIconOn /> : <CollapseIconOff />}
          </Button>
        </div>
      </CardHeader>

      <CardBody className="px-2 mt-4">
        <div className="flex flex-col gap-2">
          <Button
            fullWidth
            isIconOnly={!isExpanded}
            variant="light"
            size="lg"
            radius="sm"
            className={getButtonClasses(isActive("dashboard"))}
            onPress={() => navigate(`dashboard`)}
          >
            <DashboardIcon />
            {isExpanded && <span>Dashboard</span>}
          </Button>

          {routesData.map((route: any) => (
            <Fragment key={route.name}>
              {route.is_parent ? (
                collapsed && !isExpanded ? (
                  <Button
                    fullWidth
                    isIconOnly
                    variant="light"
                    size="lg"
                    radius="sm"
                    className={getButtonClasses(isActive(route.target_doctype))}
                  >
                    {route.icon && (
                      <svg
                        className="h-6 w-6 stroke-primary fill-transparent"
                        aria-hidden="true"
                      >
                        <use href={`#icon-${route.icon}`}></use>
                      </svg>
                    )}
                  </Button>
                ) : (
                  <Accordion
                    className="p-0"
                    itemClasses={itemClasses}
                    fullWidth
                  >
                    <AccordionItem
                      key={route.name}
                      title={route.route_label || route.name}
                      startContent={
                        <svg
                          className="h-6 w-6 stroke-primary fill-transparent"
                          aria-hidden="true"
                        >
                          <use href={`#icon-${route.icon}`}></use>
                        </svg>
                      }
                    >
                      <div className="flex flex-col gap-1 pl-2">
                        {route.children?.map((child: any) => (
                          <Button
                            key={child.name}
                            variant="light"
                            size="lg"
                            fullWidth
                            isIconOnly={!isExpanded}
                            radius="sm"
                            className={getButtonClasses(
                              isActive(child.route_label)
                            )}
                            onPress={() => {
                              navigate(
                                `/doctype/${
                                  routesData.find(
                                    (r: any) => r.name === child.route_label
                                  )?.target_doctype
                                }`
                              );
                            }}
                          >
                            <svg
                              className="h-5 w-5 stroke-primary fill-transparent"
                              aria-hidden="true"
                            >
                              <use href={`#icon-${child.icon}`}></use>
                            </svg>
                            {isExpanded && <span>{child.route_label}</span>}
                          </Button>
                        ))}
                      </div>
                    </AccordionItem>
                  </Accordion>
                )
              ) : (
                !childRoutes.has(route.name) && (
                  <Button
                    fullWidth
                    radius="sm"
                    variant="light"
                    size="lg"
                    isIconOnly={!isExpanded}
                    className={getButtonClasses(isActive(route.target_doctype))}
                    onPress={() => navigate(`/doctype/${route.target_doctype}`)}
                  >
                    {route.icon && (
                      <svg
                        className="h-6 w-6 stroke-primary fill-transparent"
                        aria-hidden="true"
                      >
                        <use href={`#icon-${route.icon}`}></use>
                      </svg>
                    )}
                    {isExpanded && (
                      <span>{route.route_label || route.name}</span>
                    )}
                  </Button>
                )
              )}
            </Fragment>
          ))}
        </div>
      </CardBody>
    </Card>
  );
};

export default Sidemenu;
