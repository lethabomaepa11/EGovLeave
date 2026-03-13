export const AbpAuthHeader = () => {
    return {
      headers: {
        "Abp-TenantId": "1", // ← tenant ID not name
      },
    };
  };