import { createStyles } from "antd-style";

export const useStyles = createStyles(({ token, css }) => ({
  page: css`
    min-height: 100vh;
    padding: ${token.paddingLG}px;
    background: ${token.colorBgLayout};
  `,
  header: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: ${token.marginLG}px;
  `,
  title: css`
    margin: 0;
    font-size: ${token.fontSizeXL}px;
    font-weight: ${token.fontWeightStrong};
    color: ${token.colorText};
  `,
  subtitle: css`
    margin: ${token.marginXS}px 0 0;
    color: ${token.colorTextSecondary};
  `,
  cards: css`
    display: grid;
    gap: ${token.marginLG}px;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  `,
  card: css`
    background: ${token.colorBgContainer};
    padding: ${token.paddingLG}px;
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: ${token.boxShadow};
  `,
  cardLabel: css`
    margin: 0 0 ${token.marginSM}px;
    color: ${token.colorTextSecondary};
  `,
  cardValue: css`
    margin: 0;
    font-size: ${token.fontSizeXL}px;
    font-weight: ${token.fontWeightStrong};
    color: ${token.colorText};
  `,
  actions: css`
    display: flex;
    gap: ${token.marginSM}px;
    flex-wrap: wrap;
  `,
  actionButton: css`
    padding: ${token.paddingSM}px ${token.padding}px;
    border-radius: ${token.borderRadius}px;
    border: 1px solid ${token.colorBorder};
    background: ${token.colorBgContainer};
    color: ${token.colorText};
    cursor: pointer;
    font-weight: ${token.fontWeightStrong};
  `,
}));
