using EGovLeave.Debugging;

namespace EGovLeave;

public class EGovLeaveConsts
{
    public const string LocalizationSourceName = "EGovLeave";

    public const string ConnectionStringName = "Default";

    public const bool MultiTenancyEnabled = true;


    /// <summary>
    /// Default pass phrase for SimpleStringCipher decrypt/encrypt operations
    /// </summary>
    public static readonly string DefaultPassPhrase =
        DebugHelper.IsDebug ? "gsKxGZ012HLL3MI5" : "95f524a188f9409a93360bd6b89e2923";
}
